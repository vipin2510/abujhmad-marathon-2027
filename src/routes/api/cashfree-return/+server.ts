import { redirect } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { db, REG_TABLE } from '$lib/server/supabase';
import { fetchCashfreeOrderStatus } from '$lib/server/payment/cashfree';
import { notifyEventLoop } from '$lib/server/eventloop';

// Cashfree redirects the runner here after payment. We confirm the order status
// server-to-server, mark the registration, and send to success/failure.
export const GET: RequestHandler = async ({ url }) => {
	const rid = url.searchParams.get('rid') ?? '';
	const cfid = url.searchParams.get('cfid') ?? '';

	let paid = false;
	try {
		if (cfid) paid = (await fetchCashfreeOrderStatus(cfid)) === 'PAID';
	} catch (e) {
		console.error('[cashfree-return] status check failed', e);
	}

	if (rid) {
		const { error: dbErr } = await db()
			.from(REG_TABLE)
			.update({ payment_status: paid ? 'DONE' : 'FAILED' })
			.eq('identification_number', rid);
		if (dbErr) console.error('[cashfree-return] update failed', dbErr);
		if (paid) await notifyEventLoop(rid);
	}

	redirect(303, `/register/${paid ? 'success' : 'failure'}?id=${encodeURIComponent(rid)}`);
};
