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
 * Booking id = 2-letter category code + "-" + 2 letters + 2 digits, e.g. BM-XK47.
 * Codes: N/B/O = Narayanpur/Bastar/Open 21K, T = 10K, L = Legend; M/F = gender.
 * Letters exclude I/O to avoid confusion with 1/0.
 */
function randomSuffix(): string {
	const L = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
	const D = '0123456789';
	const pick = (s: string) => s[Math.floor(Math.random() * s.length)];
	return pick(L) + pick(L) + pick(D) + pick(D);
}

export async function getUniqueIdentificationNumber(prefix: string): Promise<string> {
	for (let attempt = 0; attempt < 30; attempt++) {
		const candidate = `${prefix}-${randomSuffix()}`;
		const { data } = await db()
			.from(REG_TABLE)
			.select('id')
			.eq('identification_number', candidate)
			.maybeSingle();
		if (!data) return candidate;
	}
	return `${prefix}-${randomSuffix()}`;
}
