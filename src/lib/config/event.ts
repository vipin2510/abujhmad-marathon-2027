// ============================================================================
// AbujhMAD Marathon 2027 — single source of truth for all event data.
// TODO(2027): confirm every value below with the organiser before go-live.
// Values are seeded from the 2026 edition as placeholders.
// ============================================================================

export const EVENT = {
	name: 'AbujhMAD Marathon',
	shortName: 'AbujhMAD 2027',
	edition: '6th Edition',
	year: 2027,
	// Date & venue from the official category-reveal poster. TODO: confirm flag-off time.
	dateISO: '2027-01-10T06:00:00+05:30',
	dateLabel: '10 January 2027',
	bibExpoLabel: '8 January 2027 onwards',
	venue: 'Narayanpur, Chhattisgarh',
	startPoint: 'High School Ground',
	supportEmail: 'support@runabhujhmad.in',
	supportPhone: '+91 94791 50759',
	// Query / helpline contacts shown in the contact list.
	queryContacts: [
		{ name: 'गणेश यादव', phone: '+91 75872 36652' },
		{ name: 'नरेंद्र मेश्राम', phone: '+91 83198 81829' }
	],
	instagram: 'https://instagram.com/abujhmad_marathon',
	// 'OPEN' | 'CLOSED' | 'MAINTENANCE' — gate the registration flow
	registrationStatus: 'OPEN' as 'OPEN' | 'CLOSED' | 'MAINTENANCE'
};

// ---- Pricing ----
export const PRICING = {
	registrationFee: 299,
	tshirtFee: 220,
	currency: '₹'
};

// Districts (and pincodes) whose residents register free of cost.
export const FREE_DISTRICTS = ['Narayanpur'];
export const FREE_PINCODES = ['494661']; // Narayanpur
export const BASTAR_DISTRICTS = [
	'Jagdalpur',
	'Kondagaon',
	'Kanker',
	'Bijapur',
	'Dantewada',
	'Sukma',
	'Bastar'
];

// ---- Form option lists ----
export const TSHIRT_SIZES = ['S', 'M', 'L', 'XL', 'XXL'] as const;
export const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'] as const;
export const ID_TYPES = [
	{ value: 'AADHAR', label: 'Aadhaar', len: 12 },
	{ value: 'PAN', label: 'PAN', len: 10 },
	{ value: 'VOTER', label: 'Voter ID', len: 10 },
	{ value: 'DRIVING_LICENSE', label: 'Driving License', len: 15 }
] as const;

// ---- Races (same fee for both; free for Narayanpur district) ----
// 'TEST' is a hidden ₹1 category for payment testing (shown only via ?test=1).
export const RACES = ['21K', '10K', 'LEGEND', 'TEST'] as const;
export type Race = (typeof RACES)[number];
export const TEST_FEE = 1;

/** Legend Run: the 21 km for runners aged 45+ on race day. */
export const LEGEND_MIN_AGE = 45;
export function ageOnRaceDay(dob: string): number | null {
	const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dob);
	if (!m) return null;
	const [ry, rm, rd] = EVENT.dateISO.slice(0, 10).split('-').map(Number);
	const [y, mo, d] = [+m[1], +m[2], +m[3]];
	return ry - y - (rm < mo || (rm === mo && rd < d) ? 1 : 0);
}

// ---- Race category resolution ----
// 21 km mirrors the 2026 logic (Open / Narayanpur / Bastar). The 10 km has no
// district split. The Legend Run is its own 21 km race for runners aged 45+.
export function resolveCategory(city: string, gender: string, race: Race = '21K'): string {
	const male = gender === 'Male' || gender === 'male';
	if (race === 'TEST') return 'Test Run (₹1)';
	if (race === '10K') return male ? 'Men 10 KM' : 'Women 10 KM';
	if (race === 'LEGEND') return 'Legend Run 21 KM (45+)';
	if (city === 'Narayanpur') return male ? 'Narayanpur Open 21 KM' : 'Narayanpur Women 21 KM';
	if (BASTAR_DISTRICTS.includes(city)) return male ? 'Bastar Men 21 KM' : 'Bastar Women 21 KM';
	return male ? 'Open 21 KM' : 'Women Open 21 KM';
}

/**
 * 2-letter booking code for the id (district/distance + gender):
 * NM/NF Narayanpur, BM/BF Bastar, OM/OF Open (21K); TM/TF 10K; LM/LF Legend.
 */
export function bookingCode(race: Race, gender: string, city: string, fromNarayanpur: boolean): string {
	const g = gender === 'Female' ? 'F' : 'M';
	if (race === 'TEST') return 'Z' + g;
	if (race === '10K') return 'T' + g;
	if (race === 'LEGEND') return 'L' + g;
	const d = fromNarayanpur || city === 'Narayanpur' ? 'N' : BASTAR_DISTRICTS.includes(city) ? 'B' : 'O';
	return d + g;
}

export function isFreeDistrict(city: string, fromNarayanpur: boolean, pincode = ''): boolean {
	return (
		fromNarayanpur ||
		FREE_DISTRICTS.includes(city) ||
		FREE_PINCODES.includes((pincode || '').trim())
	);
}

// ---- Prize pool (2027 sheet: 21 km as in 2026, Team Run removed, 10 km + 21 km Legend Run age 45+ added) ----
export const PRIZE_TOTAL_LAKH = 15; // shown as ₹15 lakh via i18n 'common.lakh'
const PRIZES_21K = [100000, 50000, 20000, 15000, 10000, 5000, 4000, 3000, 2500, 2000];
const PRIZES_LEGEND = Array<number>(10).fill(5000);

/** Prize groups → divisions → ten paid places. Copy keys live under `prizes.*`. */
export const PRIZE_GROUPS = [
	{
		key: 'prizes.cat.open',
		divisions: [
			{ key: 'prizes.div.open', prizes: PRIZES_21K },
			{ key: 'prizes.div.women', prizes: PRIZES_21K }
		]
	},
	{
		key: 'prizes.cat.narayanpur',
		divisions: [
			{ key: 'prizes.div.open', prizes: PRIZES_21K },
			{ key: 'prizes.div.women', prizes: PRIZES_21K }
		]
	},
	{
		key: 'prizes.cat.bastar',
		divisions: [
			{ key: 'prizes.div.open', prizes: PRIZES_21K },
			{ key: 'prizes.div.women', prizes: PRIZES_21K }
		]
	},
	{
		key: 'prizes.cat.legend',
		divisions: [{ key: 'prizes.div.45', prizes: PRIZES_LEGEND }]
	}
].map((g) => ({
	...g,
	total: g.divisions.reduce((sum, d) => sum + d.prizes.reduce((a, b) => a + b, 0), 0)
}));

/** The five races as announced (category reveal poster), in its order. */
export const RACE_CARDS = [
	{
		n: '01',
		kind: 'race.kind.half',
		km: 21,
		title: 'race.t.open',
		desc: 'race.open_desc',
		chips: ['prizes.div.men', 'prizes.div.women'],
		group: 'prizes.cat.open'
	},
	{
		n: '02',
		kind: 'race.kind.half',
		km: 21,
		title: 'race.t.narayanpur',
		desc: 'race.narayanpur_desc',
		chips: ['prizes.div.men', 'prizes.div.women'],
		group: 'prizes.cat.narayanpur'
	},
	{
		n: '03',
		kind: 'race.kind.half',
		km: 21,
		title: 'race.t.bastar',
		desc: 'race.bastar_desc',
		chips: ['prizes.div.men', 'prizes.div.women'],
		group: 'prizes.cat.bastar'
	},
	{
		n: '04',
		kind: 'race.kind.legend',
		km: 21,
		title: 'race.kind.legend',
		desc: 'race.legend_desc',
		chips: ['prizes.div.45'],
		group: 'prizes.cat.legend'
	}
	// 10 km hidden from the website for now — re-add this card to restore it:
	// {
	// 	n: '05',
	// 	kind: 'race.kind.10k',
	// 	km: 10,
	// 	title: 'race.kind.10k',
	// 	desc: 'race.10k_desc',
	// 	chips: ['prizes.div.men', 'prizes.div.women'],
	// 	group: 'prizes.cat.10k'
	// }
].map((c) => ({
	...c,
	prize: PRIZE_GROUPS.find((g) => g.key === c.group)?.total ?? 0
}));

// ---- Schedule (TODO(2027): confirm) ----
// Copy lives in the i18n dictionary under `schedule.<key>.*`.
// `time` is shown as-is; `dateKey` items show a translated date instead.
export const SCHEDULE: { key: string; time?: string; dateKey?: string }[] = [
	{ key: 'expo', dateKey: 'schedule.expo.date' },
	{ key: 'report', time: '05:00' },
	{ key: 'flag', time: '06:00' },
	{ key: 'prize', time: '09:30' }
];

// ---- FAQ (TODO(2027): confirm) ----
// Questions/answers live in the i18n dictionary as `faq.<key>.q` / `faq.<key>.a`.
export const FAQ = ['who', 'free', 'bib', 'kit', 'payment'] as const;
