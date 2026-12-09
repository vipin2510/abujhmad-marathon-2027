import type { PaymentProvider } from './types';

// Cashfree Payment Gateway. We create an order server-side, hand the
// payment_session_id to the browser (Cashfree JS SDK opens checkout), and verify
// the order status on return at /api/cashfree-return.
// Env: CASHFREE_APP_ID, CASHFREE_SECRET_KEY, CASHFREE_ENV (production|sandbox).
const API_VERSION = '2023-08-01';

function base(): string {
	return process.env.CASHFREE_ENV === 'sandbox'
		? 'https://sandbox.cashfree.com/pg'
		: 'https://api.cashfree.com/pg';
}
function env(): 'production' | 'sandbox' {
	return process.env.CASHFREE_ENV === 'sandbox' ? 'sandbox' : 'production';
}
function headers() {
	return {
		'Content-Type': 'application/json',
		'x-api-version': API_VERSION,
		'x-client-id': process.env.CASHFREE_APP_ID ?? '',
		'x-client-secret': process.env.CASHFREE_SECRET_KEY ?? ''
	};
}

export const cashfreeProvider: PaymentProvider = {
	name: 'cashfree',
	async createOrder(input) {
		// Unique Cashfree order id per attempt. Uses "__" so the webhook can recover
		// our registration id as cfOrderId.split('__')[0] (our ids contain '-').
		const cfOrderId = `${input.id}__${Date.now().toString(36)}`;
		const returnUrl = `${input.appUrl}/api/cashfree-return?rid=${encodeURIComponent(input.id)}&cfid={order_id}`;

		const res = await fetch(`${base()}/orders`, {
			method: 'POST',
			headers: headers(),
			body: JSON.stringify({
				order_id: cfOrderId,
				order_amount: input.amount,
				order_currency: 'INR',
				customer_details: {
					customer_id: input.id,
					customer_phone: input.phone,
					customer_name: input.name || 'Runner',
					customer_email: input.email || 'runner@runabhujhmad.in'
				},
				order_meta: { return_url: returnUrl }
			})
		});
		const data = await res.json();
		if (!res.ok || !data.payment_session_id) {
			throw new Error(data?.message || `Cashfree order failed (${res.status})`);
		}
		return { mode: 'cashfree', paymentSessionId: data.payment_session_id, env: env() };
	},

	// Verification happens at /api/cashfree-return (fetches order status).
	async verifyCallback({ url }) {
		return { success: false, id: url.searchParams.get('rid') ?? '' };
	}
};

/** Returns the Cashfree order_status ('PAID', 'ACTIVE', 'EXPIRED', …). */
export async function fetchCashfreeOrderStatus(cfOrderId: string): Promise<string> {
	const res = await fetch(`${base()}/orders/${encodeURIComponent(cfOrderId)}`, {
		headers: headers()
	});
	const data = await res.json().catch(() => ({}));
	return data?.order_status ?? 'UNKNOWN';
}
