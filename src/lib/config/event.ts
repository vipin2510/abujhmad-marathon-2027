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
export const PRIZE_TOTAL_LABEL = '₹15 Lakhs';
export const PRIZE_RANKS = [
	100000, 50000, 20000, 15000, 10000, 5000, 4000, 3000, 2500, 2000
];
export const PRIZE_CATEGORIES = [
	{ category: '21K Open', prizes: PRIZE_RANKS },
	{ category: '21K Narayanpur', prizes: PRIZE_RANKS },
	{ category: '21K Bastar', prizes: PRIZE_RANKS }
];

// ---- Schedule (TODO(2027): confirm) ----
export const SCHEDULE = [
	{ time: '19–20 Feb', title: 'Bib Expo & Kit Collection', desc: 'Collect your bib and race kit at Narayanpur Stadium.' },
	{ time: '05:00 AM', title: 'Reporting', desc: 'Runners assemble at the start line.' },
	{ time: '06:00 AM', title: 'Flag-off — 21 KM', desc: 'Half marathon begins.' },
	{ time: '09:30 AM', title: 'Prize Distribution', desc: 'Winners felicitated on the main stage.' }
];

// ---- FAQ (TODO(2027): confirm) ----
export const FAQ = [
	{
		q: 'Who can participate?',
		a: 'Anyone aged 16 and above can register for the 21 KM half marathon. Runners under 18 need guardian consent.'
	},
	{
		q: 'Is registration really free for locals?',
		a: 'Yes. Runners from Narayanpur district register free of cost. Bastar-district runners get special categories.'
	},
	{
		q: 'How do I collect my bib?',
		a: 'Visit the Bib Expo on 19–20 February 2027 at Narayanpur Stadium with your registration ID.'
	},
	{
		q: 'What do I get with registration?',
		a: 'A race bib, timing, refreshments on the route, a medal for finishers, and an optional event T-shirt.'
	}
];
