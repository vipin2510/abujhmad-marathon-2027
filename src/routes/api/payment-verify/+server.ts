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
	const parsed = schema.safeParse(await request.json());
	if (!parsed.success) error(400, 'Invalid verification data');
	const d = parsed.data;

	const ok = verifyRazorpaySignature(d.razorpay_order_id, d.razorpay_payment_id, d.razorpay_signature);
	if (!ok) {
		await db().from(REG_TABLE).update({ payment_status: 'FAILED' }).eq('identification_number', d.id);
		error(400, 'Payment verification failed');
	}

	const { error: dbErr } = await db()
		.from(REG_TABLE)
		.update({ payment_status: 'DONE' })
		.eq('identification_number', d.id);
	if (dbErr) console.error('[payment-verify] update failed', dbErr);

	// Confirmed → EventLoop sends the email + WhatsApp ticket (best-effort).
	await notifyEventLoop(d.id);

	return json({ ok: true });
};
