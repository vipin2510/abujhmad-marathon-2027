import { db, REG_TABLE } from '$lib/server/supabase';

/**
 * Registration confirmations are sent by EventLoop (eventloops.in): we push
 * each confirmed runner to its partner API, it records a ticket and sends the
 * confirmation email (PDF ticket) + WhatsApp (QR) — the QR is scanned at the
 * start line with the EventLoop check-in app.
 *
 * Called server-side only, once a registration is confirmed: right after a
 * free registration is saved, and from the payment callback on success.
 * Safe to call more than once for the same runner — EventLoop de-duplicates
 * on the registration ID, so a repeated callback never double-sends.
 *
 * Env: EVENTLOOP_API_KEY (secret, from EventLoop). Without it this is a no-op.
 */
const API_URL = process.env.EVENTLOOP_API_URL ?? 'https://www.eventloops.in/api/external/booking';
const SHOW = 'abujhmad-marathon';
const PERFORMANCE = 'narayanpur';

/** EventLoop ticket category for the race_category we stored at registration. */
function tierFor(raceCategory: string): string {
	const c = raceCategory.toLowerCase();
	if (c.includes('legend')) return 'legend-21k';
	if (c.includes('10 km')) return 'run-10k';
	if (c.startsWith('narayanpur')) return 'narayanpur-21k';
	if (c.startsWith('bastar')) return 'bastar-21k';
	return 'open-21k';
}

/** Human-readable category for the ticket, e.g. "Men Half Marathon 21 KM Narayanpur". */
function categoryLabel(gender: string, raceCategory: string): string {
	const g = gender === 'Female' ? 'Women' : 'Men';
	const c = raceCategory.toLowerCase();
	if (c.includes('10 km')) return `${g} 10 KM Run`;
	if (c.includes('legend')) return `${g} Legend Half Marathon 21 KM (45+)`;
	const district = c.includes('narayanpur') ? 'Narayanpur' : c.includes('bastar') ? 'Bastar' : 'Open';
	return `${g} Half Marathon 21 KM ${district}`;
}

export async function notifyEventLoop(id: string): Promise<boolean> {
	const key = process.env.EVENTLOOP_API_KEY;
	if (!key || !id) return false;

	const { data: r, error } = await db()
		.from(REG_TABLE)
		.select('identification_number, first_name, last_name, email, mobile, gender, race_category, amount, payment_status')
		.eq('identification_number', id)
		.maybeSingle();
	if (error || !r) {
		console.error('[eventloop] registration not found', id, error);
		return false;
	}
	// Only confirmed runners: paid (DONE) or free (OFFLINE, amount 0).
	if (r.payment_status !== 'DONE' && r.payment_status !== 'OFFLINE') return false;
	// Never push the hidden ₹1 test category to EventLoop.
	if ((r.race_category ?? '').startsWith('Test')) return false;

	try {
		const res = await fetch(API_URL, {
			method: 'POST',
			headers: { 'content-type': 'application/json', authorization: `Bearer ${key}` },
			body: JSON.stringify({
				externalRef: r.identification_number,
				show: SHOW,
				performance: PERFORMANCE,
				tier: tierFor(r.race_category ?? ''),
				quantity: 1,
				amountPaid: Number(r.amount ?? 0),
				name: `${r.first_name ?? ''} ${r.last_name ?? ''}`.trim() || 'Runner',
				email: r.email ?? '',
				phone: r.mobile ?? '',
				// Extra context for the ticket/email (EventLoop may surface these):
				gender: r.gender === 'Female' ? 'Female' : 'Male',
				category: categoryLabel(r.gender ?? '', r.race_category ?? '')
			}),
			signal: AbortSignal.timeout(5_000)
		});
		const out = await res.json().catch(() => ({}));
		if (!res.ok || !out.ok) {
			console.error('[eventloop] confirmation failed', id, res.status, out);
			return false;
		}
		return true;
	} catch (e) {
		console.error('[eventloop] confirmation error', id, e);
		return false;
	}
}
