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

	// PostgREST caps each response at ~1000 rows. The DB is in eu-west-1 and the
	// server in India, so sequential paging was ~20s. Fetch the page count once,
	// then pull all pages IN PARALLEL (one round-trip of latency instead of N).
	// NOTE: `meta` (cookies/IP/UA) is intentionally excluded — the dashboard never
	// uses it and it bloated the payload to ~5 MB / 40 s, timing out the browser.
	const COLUMNS =
		'identification_number, first_name, last_name, email, mobile, gender, date_of_birth, pincode, state, city, blood_group, race_category, t_shirt_size, wants_tshirt, is_from_narayanpur, is_international, amount, payment_status, created_at';
	const PAGE = 1000;

	const { count, error: countErr } = await db()
		.from(REG_TABLE)
		.select('*', { count: 'exact', head: true });
	if (countErr) {
		console.error('[admin/registrations] count', countErr);
		error(500, 'Could not load registrations');
	}
	const pages = Math.max(1, Math.ceil((count ?? 0) / PAGE));

	const results = await Promise.all(
		Array.from({ length: pages }, (_, i) =>
			db()
				.from(REG_TABLE)
				.select(COLUMNS)
				// created_at + a stable tiebreaker so parallel pages don't overlap
				.order('created_at', { ascending: false })
				.order('identification_number', { ascending: false })
				.range(i * PAGE, i * PAGE + PAGE - 1)
		)
	);
	const failed = results.find((r) => r.error);
	if (failed?.error) {
		console.error('[admin/registrations] page', failed.error);
		error(500, 'Could not load registrations');
	}
	const rows = results.flatMap((r) => r.data ?? []);
	return json({ rows });
};
