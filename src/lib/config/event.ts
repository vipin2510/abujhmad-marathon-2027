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
	// TODO(2027): confirm date, time & venue
	dateISO: '2027-02-21T06:00:00+05:30',
	dateLabel: '21 February 2027',
	bibExpoLabel: '19–20 February 2027',
	venue: 'Narayanpur, Chhattisgarh',
	startPoint: 'Narayanpur Stadium',
	supportEmail: 'support@runabhujhmad.in',
	supportPhone: '+91 00000 00000', // TODO(2027)
	instagram: 'https://instagram.com/',
	// 'OPEN' | 'CLOSED' | 'MAINTENANCE' — gate the registration flow
	registrationStatus: 'OPEN' as 'OPEN' | 'CLOSED' | 'MAINTENANCE'
};

// ---- Pricing (TODO(2027): confirm) ----
export const PRICING = {
	registrationFee: 299,
	tshirtFee: 200,
	teamTshirtFee: 200, // bundle for all 4 members
	currency: '₹'
};

// Districts whose residents register free of cost.
export const FREE_DISTRICTS = ['Narayanpur'];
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

// ---- Race category resolution (mirrors the 2026 Abujhmad logic) ----
export function resolveCategory(city: string, gender: string): string {
	const male = gender === 'Male' || gender === 'male';
	if (city === 'Narayanpur') return male ? 'Narayanpur Open 21 KM' : 'Narayanpur Women 21 KM';
	if (BASTAR_DISTRICTS.includes(city)) return male ? 'Bastar Men 21 KM' : 'Bastar Women 21 KM';
	return male ? 'Open 21 KM' : 'Women Open 21 KM';
}

export function isFreeDistrict(city: string, fromNarayanpur: boolean): boolean {
	return fromNarayanpur || FREE_DISTRICTS.includes(city);
}

// ---- Prize pool (TODO(2027): confirm) ----
export const PRIZE_TOTAL_LAKH = 15; // shown as ₹15 lakh via i18n 'common.lakh'
export const PRIZE_RANKS = [
	100000, 50000, 20000, 15000, 10000, 5000, 4000, 3000, 2500, 2000
];
export const PRIZE_CATEGORIES = [
	{ key: 'prizes.cat.open', prizes: PRIZE_RANKS },
	{ key: 'prizes.cat.narayanpur', prizes: PRIZE_RANKS },
	{ key: 'prizes.cat.bastar', prizes: PRIZE_RANKS }
];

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
