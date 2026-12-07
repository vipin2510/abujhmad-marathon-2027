import crypto from 'node:crypto';
import type { PaymentProvider } from './types';

// Razorpay Standard Checkout (works with HDFC Bank CollectNow, which is Razorpay).
// We create a lightweight Order server-side (fast), then the browser opens the
// Razorpay Checkout modal in-page — no slow hosted payment-link redirect.
// Payment is verified at /api/payment-verify (signature check).
const ORDERS_API = 'https://api.razorpay.com/v1/orders';

function auth(): string {
	const id = process.env.RAZORPAY_KEY_ID ?? '';
	const secret = process.env.RAZORPAY_KEY_SECRET ?? '';
	return 'Basic ' + Buffer.from(`${id}:${secret}`).toString('base64');
}

export const razorpayProvider: PaymentProvider = {
	name: 'razorpay',
	async createOrder(input) {
		const amountPaise = Math.round(input.amount * 100);
		const res = await fetch(ORDERS_API, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json', Authorization: auth() },
			body: JSON.stringify({
				amount: amountPaise,
				currency: 'INR',
				receipt: input.id,
				notes: { registration_id: input.id }
			})
		});
		const order = await res.json();
		if (!res.ok || !order.id) {
			throw new Error(order?.error?.description || `Razorpay order failed (${res.status})`);
		}
		return {
			mode: 'checkout',
			keyId: process.env.RAZORPAY_KEY_ID ?? '',
			orderId: order.id,
			amount: amountPaise,
			name: input.name,
			email: input.email,
			phone: input.phone
		};
	},

	// Not used for checkout (verification happens at /api/payment-verify), but the
	// interface requires it. Kept as a safe no-op.
	async verifyCallback({ url }) {
		return { success: false, id: url.searchParams.get('id') ?? '' };
	}
};

/** Verify a Razorpay Checkout success payload: HMAC_SHA256(order_id|payment_id). */
export function verifyRazorpaySignature(
	orderId: string,
	paymentId: string,
	signature: string
): boolean {
	const expected = crypto
		.createHmac('sha256', process.env.RAZORPAY_KEY_SECRET ?? '')
		.update(`${orderId}|${paymentId}`)
		.digest('hex');
	return expected.length === signature.length &&
		crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(signature));
}
