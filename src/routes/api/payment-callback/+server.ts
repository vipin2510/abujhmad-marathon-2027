import { redirect } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { getPaymentProvider } from '$lib/server/payment';
import { db, REG_TABLE, TEAM_TABLE } from '$lib/server/supabase';

async function handle(url: URL, body: Record<string, string>): Promise<Response> {
	const provider = getPaymentProvider();
	const { success, id, kind } = await provider.verifyCallback({ url, body });

	if (id) {
		const table = kind === 'team' ? TEAM_TABLE : REG_TABLE;
		const col = kind === 'team' ? 'team_id' : 'identification_number';
		const { error: dbErr } = await db()
			.from(table)
			.update({ payment_status: success ? 'DONE' : 'FAILED' })
			.eq(col, id);
		if (dbErr) console.error('[payment-callback] update failed', dbErr);
	}

	if (success) redirect(303, `/register/success?id=${encodeURIComponent(id)}&kind=${kind}`);
	redirect(303, `/register/failure?id=${encodeURIComponent(id)}&kind=${kind}`);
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
