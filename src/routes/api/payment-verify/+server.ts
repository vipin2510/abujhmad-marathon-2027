import { json, error } from '@sveltejs/kit';
import { z } from 'zod';
import type { RequestHandler } from './$types';
import { db, REG_TABLE } from '$lib/server/supabase';
import { verifyRazorpaySignature } from '$lib/server/payment/razorpay';
import { notifyEventLoop } from '$lib/server/eventloop';

const schema = z.object({
	id: z.string().min(1),
	razorpay_order_id: z.string().min(1),
	razorpay_payment_id: z.string().min(1),
	razorpay_signature: z.string().min(1)
});

export const POST: RequestHandler = async ({ request }) => {
	let body: unknown;
	try {
		body = await request.json();
	} catch {
		error(400, 'Invalid request body');
	}
	const parsed = schema.safeParse(body);
	if (!parsed.success) error(400, 'Invalid verification data');
	const d = parsed.data;

	let ok = false;
	try {
		ok = verifyRazorpaySignature(d.razorpay_order_id, d.razorpay_payment_id, d.razorpay_signature);
	} catch (e) {
		console.error('[payment-verify] signature error', e);
	}
	if (!ok) {
		await db()
			.from(REG_TABLE)
			.update({ payment_status: 'FAILED' })
			.eq('identification_number', d.id)
			.then(null, () => {});
		error(400, 'Payment verification failed');
	}

	// Payment is confirmed — mark DONE, then EventLoop sends email + WhatsApp.
	// notifyEventLoop never throws and is bounded to 5s (safe under the 10s limit).
	const { error: dbErr } = await db()
		.from(REG_TABLE)
		.update({ payment_status: 'DONE' })
		.eq('identification_number', d.id);
	if (dbErr) console.error('[payment-verify] update failed', dbErr);

	await notifyEventLoop(d.id);

	return json({ ok: true });
};
