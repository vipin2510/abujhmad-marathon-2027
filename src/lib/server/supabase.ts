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
export const TEAM_TABLE = 'registrations_2027_teams';

function randomId(len = 4): string {
	const chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
	let out = '';
	for (let i = 0; i < len; i++) out += chars.charAt(Math.floor(Math.random() * chars.length));
	return out;
}

/** 4-char alphanumeric id, unique against registrations_2027 (ports 2026 logic). */
export async function getUniqueIdentificationNumber(): Promise<string> {
	for (let attempt = 0; attempt < 20; attempt++) {
		const candidate = randomId();
		const { data, error } = await db()
			.from(REG_TABLE)
			.select('id')
			.eq('identification_number', candidate)
			.maybeSingle();
		if (!error && !data) return candidate;
	}
	return randomId(6);
}

export async function getUniqueTeamId(): Promise<string> {
	for (let attempt = 0; attempt < 20; attempt++) {
		const candidate = 'T' + randomId(4);
		const { data, error } = await db()
			.from(TEAM_TABLE)
			.select('id')
			.eq('team_id', candidate)
			.maybeSingle();
		if (!error && !data) return candidate;
	}
	return 'T' + randomId(6);
}
