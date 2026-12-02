import crypto from 'node:crypto';
import type { PaymentProvider } from './types';

// ICICI aggregator (ports ~/Downloads/bastar-marathon-main/app/api/create-order).
// Server calls ICICI, gets a redirect URI + tranCtx, then the browser is sent there.
function iciciHash(params: Record<string, string>, key: string): string {
	const data = Object.keys(params)
		.sort()
		.map((k) => params[k])
		.join('');
	return crypto.createHmac('sha256', key).update(data).digest('hex');
}

function txnDateStamp(): string {
	// YYYYMMDDHHMMSS in local time
	const d = new Date();
	const p = (n: number) => String(n).padStart(2, '0');
	return `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}${p(d.getHours())}${p(d.getMinutes())}${p(d.getSeconds())}`;
}

export const iciciProvider: PaymentProvider = {
	name: 'icici',
	async createOrder(input) {
		const key = process.env.ICICI_KEY ?? '';
		const returnURL = new URL('/api/payment-callback', input.appUrl);
		returnURL.searchParams.set('provider', 'icici');
		returnURL.searchParams.set('kind', input.kind);

		const payloadParams: Record<string, string> = {
			merchantId: process.env.ICICI_MERCHANT_ID ?? '',
			aggregatorID: process.env.ICICI_AGGREGATOR_ID ?? '',
			merchantTxnNo: `TXN${Math.floor(Date.now() / 1000)}${Math.floor(Math.random() * 99)}`,
			amount: input.amount.toFixed(2),
			currencyCode: '356',
			payType: '0',
			customerEmailID: input.email,
			transactionType: 'SALE',
			returnURL: returnURL.toString(),
			txnDate: txnDateStamp(),
			customerMobileNo: input.phone,
			customerName: input.name,
			addlParam1: input.id // identification_number / team_id echoed back on callback
		};
		const payload = { ...payloadParams, secureHash: iciciHash(payloadParams, key) };

		const res = await fetch(process.env.ICICI_URL ?? '', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(payload)
		});
		if (!res.ok) throw new Error(`ICICI API returned ${res.status}`);
		const data = await res.json();
		if (data.responseCode !== 'R1000' && data.responseCode !== '0000') {
			throw new Error(data.respDescription || 'Payment initiation failed');
		}
		return { mode: 'redirect', url: `${data.redirectURI}?tranCtx=${data.tranCtx}` };
	},
	async verifyCallback({ url, body }) {
		const id = body.addlParam1 ?? url.searchParams.get('id') ?? '';
		const code = body.responseCode ?? url.searchParams.get('responseCode') ?? '';
		return {
			success: code === '0000' || code === 'R1000',
			id,
			kind: (url.searchParams.get('kind') as 'individual' | 'team') ?? 'individual'
		};
	}
};
