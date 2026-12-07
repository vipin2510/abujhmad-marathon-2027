import { createClient } from '@supabase/supabase-js';

// Consolidated project vknemthgkkbseucxgmyc, schema `marathon`.
// Lazy singleton — never constructed at import time so route analysis / build
// does not fail when env vars are absent.
function makeClient() {
	return createClient(process.env.SUPABASE_URL ?? '', process.env.SUPABASE_ANON_KEY ?? '', {
		db: { schema: 'marathon' }
	});
}
let _client: ReturnType<typeof makeClient> | null = null;
export function db() {
	return (_client ??= makeClient());
}

export const REG_TABLE = 'registrations_2027';

/**
 * Booking id = 2-letter category code + sequential number, e.g. NM01, OF23, TF07.
 * Codes: N/B/O = Narayanpur/Bastar/Open 21K, T = 10K, L = Legend; M/F = gender.
 * The number is zero-padded to 2 digits and grows to 3+ past 99 per category.
 */
export async function getUniqueIdentificationNumber(prefix: string): Promise<string> {
	// Highest number already used for this category code.
	const { data } = await db()
		.from(REG_TABLE)
		.select('identification_number')
		.like('identification_number', `${prefix}%`);
	let max = 0;
	for (const row of data ?? []) {
		const n = parseInt(String(row.identification_number).slice(prefix.length), 10);
		if (Number.isFinite(n) && n > max) max = n;
	}
	// Find the next free slot (guards against gaps / concurrent inserts).
	for (let n = max + 1; n <= max + 50; n++) {
		const candidate = prefix + String(n).padStart(2, '0');
		const { data: exists } = await db()
			.from(REG_TABLE)
			.select('id')
			.eq('identification_number', candidate)
			.maybeSingle();
		if (!exists) return candidate;
	}
	return prefix + String(max + 1).padStart(2, '0');
}
