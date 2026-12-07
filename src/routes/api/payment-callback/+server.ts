import { redirect } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { getPaymentProvider } from '$lib/server/payment';
import { db, REG_TABLE } from '$lib/server/supabase';
import { notifyEventLoop } from '$lib/server/eventloop';

async function handle(url: URL, body: Record<string, string>): Promise<Response> {
	const provider = getPaymentProvider();
	const { success, id } = await provider.verifyCallback({ url, body });

	if (id) {
		const { error: dbErr } = await db()
			.from(REG_TABLE)
			.update({ payment_status: success ? 'DONE' : 'FAILED' })
			.eq('identification_number', id);
		if (dbErr) console.error('[payment-callback] update failed', dbErr);
		// Paid: EventLoop sends the confirmation email + WhatsApp ticket.
		else if (success) await notifyEventLoop(id);
	}

	if (success) redirect(303, `/register/success?id=${encodeURIComponent(id)}`);
	redirect(303, `/register/failure?id=${encodeURIComponent(id)}`);
}

export const GET: RequestHandler = async ({ url }) => handle(url, {});

export const POST: RequestHandler = async ({ url, request }) => {
	let body: Record<string, string> = {};
	const ct = request.headers.get('content-type') ?? '';
	try {
		if (ct.includes('application/json')) {
			body = await request.json();
		} else {
			const form = await request.formData();
			for (const [k, v] of form.entries()) body[k] = String(v);
		}
	} catch {
		// ignore — some gateways send empty bodies
	}
	return handle(url, body);
};
