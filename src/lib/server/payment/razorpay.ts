import crypto from 'node:crypto';
import type { PaymentProvider } from './types';

// Razorpay Payment Links (works with HDFC Bank CollectNow, which is Razorpay).
// We create a hosted payment link server-side and redirect the browser to it.
// On completion Razorpay redirects to our callback_url with a signed payload.
const API = 'https://api.razorpay.com/v1/payment_links';

function auth(): string {
	const id = process.env.RAZORPAY_KEY_ID ?? '';
	const secret = process.env.RAZORPAY_KEY_SECRET ?? '';
	return 'Basic ' + Buffer.from(`${id}:${secret}`).toString('base64');
}

export const razorpayProvider: PaymentProvider = {
	name: 'razorpay',
	async createOrder(input) {
		const cb = new URL('/api/payment-callback', input.appUrl);
		cb.searchParams.set('provider', 'razorpay');
		cb.searchParams.set('id', input.id); // fallback id on callback

		const res = await fetch(API, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json', Authorization: auth() },
			body: JSON.stringify({
				amount: Math.round(input.amount * 100), // paise
				currency: 'INR',
				// HDFC CollectNow mandates an expiry; give the runner 60 minutes.
				expire_by: Math.floor(Date.now() / 1000) + 60 * 60,
				accept_partial: false,
				reference_id: input.id, // our registration id, echoed back on callback
				description: `AbujhMAD Marathon 2027 registration (${input.id})`,
				customer: {
					name: input.name,
					contact: input.phone,
					...(input.email ? { email: input.email } : {})
				},
				notify: { sms: false, email: false },
				reminder_enable: false,
				callback_url: cb.toString(),
				callback_method: 'get',
				notes: { registration_id: input.id }
			})
		});

		const data = await res.json();
		if (!res.ok || !data.short_url) {
			throw new Error(data?.error?.description || `Razorpay link failed (${res.status})`);
		}
		return { mode: 'redirect', url: data.short_url };
	},

	async verifyCallback({ url }) {
		const p = url.searchParams;
		const paymentId = p.get('razorpay_payment_id') ?? '';
		const linkId = p.get('razorpay_payment_link_id') ?? '';
		const refId = p.get('razorpay_payment_link_reference_id') ?? '';
		const status = p.get('razorpay_payment_link_status') ?? '';
		const signature = p.get('razorpay_signature') ?? '';
		const id = refId || p.get('id') || '';

		if (!paymentId || !signature) return { success: false, id };

		const expected = crypto
			.createHmac('sha256', process.env.RAZORPAY_KEY_SECRET ?? '')
			.update(`${linkId}|${refId}|${status}|${paymentId}`)
			.digest('hex');

		const ok = expected === signature && status === 'paid';
		return { success: ok, id };
	}
};
