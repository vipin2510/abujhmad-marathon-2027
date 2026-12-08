import crypto from 'node:crypto';
import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { db, REG_TABLE } from '$lib/server/supabase';
import { notifyEventLoop } from '$lib/server/eventloop';

/**
 * Razorpay webhook — the reliable server-to-server confirmation. Razorpay calls
 * this on every paid order, even if the runner's browser closed before the
 * client-side verify ran. Idempotent: marking DONE and notifying EventLoop are
 * both safe to repeat (EventLoop de-duplicates on the registration id).
 *
 * Configure in the Razorpay/CollectNow dashboard:
 *   URL    https://www.runabhujhmad.in/api/razorpay-webhook
 *   Events order.paid, payment.captured
 *   Secret -> set as RAZORPAY_WEBHOOK_SECRET in Vercel env
 */
export const POST: RequestHandler = async ({ request }) => {
	const secret = process.env.RAZORPAY_WEBHOOK_SECRET;
	const raw = await request.text();
	const signature = request.headers.get('x-razorpay-signature') ?? '';

	if (!secret) {
		console.error('[razorpay-webhook] RAZORPAY_WEBHOOK_SECRET not set');
		return json({ ok: false }, { status: 503 });
	}

	// Verify the webhook signature against the raw body.
	const expected = crypto.createHmac('sha256', secret).update(raw).digest('hex');
	const valid =
		expected.length === signature.length &&
		crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(signature));
	if (!valid) {
		console.error('[razorpay-webhook] bad signature');
		return json({ ok: false }, { status: 400 });
	}

	let event: {
		event?: string;
		payload?: {
			order?: { entity?: { receipt?: string; notes?: Record<string, string> } };
			payment?: { entity?: { notes?: Record<string, string> } };
		};
	};
	try {
		event = JSON.parse(raw);
	} catch {
		return json({ ok: false }, { status: 400 });
	}

	// Our registration id travels on the order's receipt + notes.registration_id.
	const order = event.payload?.order?.entity;
	const payment = event.payload?.payment?.entity;
	const id =
		order?.notes?.registration_id ||
		order?.receipt ||
		payment?.notes?.registration_id ||
		'';

	if ((event.event === 'order.paid' || event.event === 'payment.captured') && id) {
		const { error: dbErr } = await db()
			.from(REG_TABLE)
			.update({ payment_status: 'DONE' })
			.eq('identification_number', id);
		if (dbErr) console.error('[razorpay-webhook] update failed', id, dbErr);
		await notifyEventLoop(id);
	}

	// Always 200 so Razorpay doesn't retry a handled event.
	return json({ ok: true });
};
