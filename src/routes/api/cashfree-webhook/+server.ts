import crypto from 'node:crypto';
import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { db, REG_TABLE } from '$lib/server/supabase';
import { notifyEventLoop } from '$lib/server/eventloop';

/**
 * Cashfree webhook — reliable server-to-server payment confirmation, even if the
 * runner's browser never returns. Idempotent (marking DONE + EventLoop dedupe).
 *
 * Configure in the Cashfree dashboard → Developers → Webhooks:
 *   URL   https://www.runabhujhmad.in/api/cashfree-webhook
 *   Events PAYMENT_SUCCESS_WEBHOOK (and PAYMENT_FAILED_WEBHOOK)
 * Signature is verified with CASHFREE_SECRET_KEY.
 */
export const POST: RequestHandler = async ({ request }) => {
	const secret = process.env.CASHFREE_SECRET_KEY ?? '';
	const raw = await request.text();
	const signature = request.headers.get('x-webhook-signature') ?? '';
	const timestamp = request.headers.get('x-webhook-timestamp') ?? '';

	// Verify: Base64(HMAC_SHA256(timestamp + rawBody, secret)) === x-webhook-signature
	const expected = crypto
		.createHmac('sha256', secret)
		.update(timestamp + raw)
		.digest('base64');
	if (!secret || !signature || expected !== signature) {
		console.error('[cashfree-webhook] bad signature');
		return json({ ok: false }, { status: 400 });
	}

	let event: {
		type?: string;
		data?: { order?: { order_id?: string }; payment?: { payment_status?: string } };
	};
	try {
		event = JSON.parse(raw);
	} catch {
		return json({ ok: false }, { status: 400 });
	}

	const cfOrderId = event.data?.order?.order_id ?? '';
	const rid = cfOrderId.split('__')[0];
	const success =
		event.type === 'PAYMENT_SUCCESS_WEBHOOK' || event.data?.payment?.payment_status === 'SUCCESS';

	if (rid && success) {
		const { error: dbErr } = await db()
			.from(REG_TABLE)
			.update({ payment_status: 'DONE' })
			.eq('identification_number', rid);
		if (dbErr) console.error('[cashfree-webhook] update failed', rid, dbErr);
		await notifyEventLoop(rid);
	}

	return json({ ok: true });
};
