// Starts payment for a saved registration.
// - 'checkout' (Razorpay): open the Razorpay Checkout modal in-page (fast), then
//   verify server-side and navigate to success/failure.
// - 'redirect' gateways: navigate the browser to the gateway URL.
// - 'form' gateways (PayU): return the form; the page renders <PaymentRedirect>.
export type FormOrder = { mode: 'form'; url: string; fields: Record<string, string> };
type CheckoutOrder = {
	mode: 'checkout';
	keyId: string;
	orderId: string;
	amount: number;
	name: string;
	email: string;
	phone: string;
};
type CashfreeOrder = { mode: 'cashfree'; paymentSessionId: string; env: 'production' | 'sandbox' };
type OrderResult = { mode: 'redirect'; url: string } | FormOrder | CheckoutOrder | CashfreeOrder;

type PayPayload = { id: string; amount: number; name: string; email: string; phone: string };

function loadScript(src: string, globalName: string): Promise<void> {
	return new Promise((resolve, reject) => {
		if (typeof window !== 'undefined' && (window as unknown as Record<string, unknown>)[globalName])
			return resolve();
		const s = document.createElement('script');
		s.src = src;
		s.onload = () => resolve();
		s.onerror = () => reject(new Error('Could not load the payment window'));
		document.head.appendChild(s);
	});
}

export async function startPayment(payload: PayPayload): Promise<FormOrder | null> {
	const res = await fetch('/api/create-order', {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(payload)
	});
	if (!res.ok) throw new Error('Could not start payment');
	const result: OrderResult = await res.json();

	if (result.mode === 'redirect') {
		window.location.assign(result.url);
		return null;
	}
	if (result.mode === 'form') return result;

	if (result.mode === 'cashfree') {
		// Cashfree JS SDK — redirects to Cashfree, then back to /api/cashfree-return.
		await loadScript('https://sdk.cashfree.com/js/v3/cashfree.js', 'Cashfree');
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		const Cashfree = (window as unknown as { Cashfree: any }).Cashfree;
		const cashfree = Cashfree({ mode: result.env });
		cashfree.checkout({ paymentSessionId: result.paymentSessionId, redirectTarget: '_self' });
		return null;
	}

	// Razorpay Checkout modal
	await loadScript('https://checkout.razorpay.com/v1/checkout.js', 'Razorpay');
	const go = (ok: boolean) =>
		window.location.assign(
			`/register/${ok ? 'success' : 'failure'}?id=${encodeURIComponent(payload.id)}`
		);

	return new Promise<null>((resolve) => {
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		const Razorpay = (window as unknown as { Razorpay: any }).Razorpay;
		const rzp = new Razorpay({
			key: result.keyId,
			order_id: result.orderId,
			amount: result.amount,
			currency: 'INR',
			name: 'AbujhMAD Marathon 2027',
			description: 'Race registration',
			image: '/img/mark.png',
			prefill: { name: result.name, email: result.email, contact: result.phone },
			theme: { color: '#1f7a3d' },
			// eslint-disable-next-line @typescript-eslint/no-explicit-any
			handler: async (resp: any) => {
				try {
					const v = await fetch('/api/payment-verify', {
						method: 'POST',
						headers: { 'Content-Type': 'application/json' },
						body: JSON.stringify({ id: payload.id, ...resp })
					});
					go(v.ok);
				} catch {
					go(false);
				}
			},
			modal: { ondismiss: () => resolve(null) }
		});
		rzp.on('payment.failed', () => go(false));
		rzp.open();
	});
}
