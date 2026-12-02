import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

// Proxy to India Post pincode API → { state, district }.
export const GET: RequestHandler = async ({ url }) => {
	const pin = url.searchParams.get('pin') ?? '';
	if (!/^\d{6}$/.test(pin)) return json({ ok: false });
	try {
		const res = await fetch(`https://api.postalpincode.in/pincode/${pin}`);
		const data = await res.json();
		const po = data?.[0]?.PostOffice?.[0];
		if (!po) return json({ ok: false });
		return json({ ok: true, state: po.State, district: po.District });
	} catch {
		return json({ ok: false });
	}
};
