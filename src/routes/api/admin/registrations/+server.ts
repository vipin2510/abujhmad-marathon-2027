import { json, error } from '@sveltejs/kit';
import crypto from 'node:crypto';
import type { RequestHandler } from './$types';
import { db, REG_TABLE } from '$lib/server/supabase';

// Admin-only: returns all registrations. Gated by ADMIN_PASSWORD (sent in the
// X-Admin-Password header). Data is fetched server-side and only returned after
// the password checks out.
function passwordOk(given: string): boolean {
	const expected = process.env.ADMIN_PASSWORD ?? '';
	if (!expected || !given) return false;
	const a = Buffer.from(given);
	const b = Buffer.from(expected);
	return a.length === b.length && crypto.timingSafeEqual(a, b);
}

export const GET: RequestHandler = async ({ request }) => {
	const pw = request.headers.get('x-admin-password') ?? '';
	if (!passwordOk(pw)) error(401, 'Unauthorized');

	// PostgREST caps each response at ~1000 rows, so page through until the
	// table is exhausted — otherwise the dashboard silently sees only a slice.
	// NOTE: `meta` (cookies/IP/UA) is intentionally excluded — the dashboard never
	// uses it and it bloated the payload to ~5 MB / 40 s, timing out the browser.
	const COLUMNS =
		'identification_number, first_name, last_name, email, mobile, gender, date_of_birth, pincode, state, city, blood_group, race_category, t_shirt_size, wants_tshirt, is_from_narayanpur, is_international, amount, payment_status, created_at';
	const PAGE = 1000;
	const rows: unknown[] = [];
	for (let from = 0; ; from += PAGE) {
		const { data, error: dbErr } = await db()
			.from(REG_TABLE)
			.select(COLUMNS)
			.order('created_at', { ascending: false })
			.range(from, from + PAGE - 1);
		if (dbErr) {
			console.error('[admin/registrations]', dbErr);
			error(500, 'Could not load registrations');
		}
		if (!data || data.length === 0) break;
		rows.push(...data);
		if (data.length < PAGE) break;
	}
	return json({ rows });
};
