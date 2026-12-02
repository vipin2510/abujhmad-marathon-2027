// Drive the browser to the payment step based on the server's CreateOrderResult.
type OrderResult =
	| { mode: 'redirect'; url: string }
	| { mode: 'form'; url: string; fields: Record<string, string> };

export async function startPayment(payload: {
	kind: 'individual' | 'team';
	id: string;
	amount: number;
	name: string;
	email: string;
	phone: string;
}): Promise<void> {
	const res = await fetch('/api/create-order', {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(payload)
	});
	if (!res.ok) throw new Error('Could not start payment');
	const result: OrderResult = await res.json();

	if (result.mode === 'redirect') {
		window.location.href = result.url;
		return;
	}
	// mode === 'form' → build and auto-submit a POST form (PayU hosted checkout)
	const form = document.createElement('form');
	form.method = 'POST';
	form.action = result.url;
	for (const [k, v] of Object.entries(result.fields)) {
		const input = document.createElement('input');
		input.type = 'hidden';
		input.name = k;
		input.value = v;
		form.appendChild(input);
	}
	document.body.appendChild(form);
	form.submit();
}
