import { json, error } from '@sveltejs/kit';
import { z } from 'zod';
import type { RequestHandler } from './$types';
import { db, TEAM_TABLE, getUniqueTeamId } from '$lib/server/supabase';
import { PRICING, EVENT } from '$lib/config/event';

const schema = z.object({
	team_name: z.string().min(1).max(80),
	mobile: z.string().regex(/^\d{7,15}$/),
	email: z.string().email().optional().or(z.literal('')),
	wants_tshirt: z.boolean().default(false)
});

export const POST: RequestHandler = async ({ request }) => {
	if (EVENT.registrationStatus !== 'OPEN') error(403, 'Registration is not open');

	const parsed = schema.safeParse(await request.json());
	if (!parsed.success) error(400, 'Invalid team data');
	const d = parsed.data;

	// 4 members × registration fee, plus optional team t-shirt bundle.
	const amount = PRICING.registrationFee * 4 + (d.wants_tshirt ? PRICING.teamTshirtFee : 0);
	const team_id = await getUniqueTeamId();

	const { error: dbErr } = await db().from(TEAM_TABLE).insert({
		team_id,
		team_name: d.team_name,
		mobile: d.mobile,
		email: d.email || null,
		wants_tshirt: d.wants_tshirt,
		amount,
		payment_status: 'PENDING'
	});

	if (dbErr) {
		console.error('[api/register-team] insert failed', dbErr);
		error(500, 'Could not save team registration');
	}

	return json({ id: team_id, amount });
};
