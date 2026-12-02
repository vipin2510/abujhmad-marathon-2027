import crypto from 'node:crypto';
import type { PaymentProvider } from './types';

// PayU hosted checkout (ports ~/marathon-website/app/api/create-order/route.ts).
// Browser auto-POSTs the returned fields to PUBLIC_PAYU_URL. PayU then calls
// surl/furl (our /api/payment-callback) on success/failure.
export const payuProvider: PaymentProvider = {
	name: 'payu',
	async createOrder(input) {
		const key = process.env.PAYU_KEY ?? '';
		const salt = process.env.PAYU_SALT ?? '';
		const payuUrl = process.env.PUBLIC_PAYU_URL ?? 'https://secure.payu.in/_payment';
		const txnid = `txn_${Date.now()}`;
		const productinfo = 'Marathon Registration';
		const amount = String(input.amount);

		// hash: key|txnid|amount|productinfo|firstname|email|udf1..udf10 (empty)|salt
		const hashString = `${key}|${txnid}|${amount}|${productinfo}|${input.name}|${input.email}|||||||||||${salt}`;
		const hash = crypto.createHash('sha512').update(hashString).digest('hex');

		const cb = (success: boolean) => {
			const u = new URL('/api/payment-callback', input.appUrl);
			u.searchParams.set('provider', 'payu');
			u.searchParams.set('id', input.id);
			u.searchParams.set('kind', input.kind);
			u.searchParams.set('success', String(success));
			return u.toString();
		};

		return {
			mode: 'form',
			url: payuUrl,
			fields: {
				key,
				txnid,
				amount,
				productinfo,
				firstname: input.name,
				email: input.email,
				phone: input.phone,
				surl: cb(true),
				furl: cb(false),
				hash
			}
		};
	},
	async verifyCallback({ url }) {
		return {
			success: url.searchParams.get('success') === 'true',
			id: url.searchParams.get('id') ?? '',
			kind: (url.searchParams.get('kind') as 'individual' | 'team') ?? 'individual'
		};
	}
};
