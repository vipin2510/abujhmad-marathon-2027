// Starts payment for a saved registration.
// - 'redirect' gateways: we navigate the browser to the gateway URL.
// - 'form' gateways (PayU hosted checkout): we return the form, and the page
//   renders <PaymentRedirect> which posts it declaratively. No hand-built DOM.
export type FormOrder = { mode: 'form'; url: string; fields: Record<string, string> };
type OrderResult = { mode: 'redirect'; url: string } | FormOrder;

export async function startPayment(payload: {
	kind: 'individual' | 'team';
	id: string;
	amount: number;
	name: string;
	email: string;
	phone: string;
}): Promise<FormOrder | null> {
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
	return result;
}
