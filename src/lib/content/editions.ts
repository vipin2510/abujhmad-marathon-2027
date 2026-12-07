// Past editions — the race's history and photo archive.
// Facts come from the organisers' own record ("Abujhmad marathon की सफ़रनामा")
// and the 2025/2026 photo drives. Don't add numbers that aren't sourced.
import type { Locale } from '$lib/i18n/dict';

export type Photo = {
	/** Base path without extension; `-sm.jpg` is the 720px thumbnail, `.jpg` the 1600px original. */
	id: string;
	alt: Record<Locale, string>;
	portrait?: boolean;
};

export const photoSrc = (p: Photo, size: 'sm' | 'lg' = 'lg') =>
	`/img/editions/${p.id}${size === 'sm' ? '-sm' : ''}.jpg`;

const ph = (id: string, en: string, hi: string, portrait = false): Photo => ({
	id,
	alt: { en, hi },
	portrait
});

/** One line per edition, oldest first. Copy lives in the dictionary under `ed.m{year}`. */
export const MILESTONES = [
	{ year: 2019, edition: 1, dateISO: '2019-01-10' },
	{ year: 2020, edition: 2, dateISO: '2020-02-08' },
	{ year: 2021, edition: 3, dateISO: '2021' },
	{ year: 2025, edition: 4, dateISO: '2025-03-02' },
	{ year: 2026, edition: 5, dateISO: '2026-01-31' },
	{ year: 2027, edition: 6, dateISO: '', upcoming: true }
] as const;

export type EditionEvent = {
	/** Dictionary prefix: `ed.{key}.title`, `ed.{key}.desc`. */
	key: string;
	dateISO: string;
	icon: 'flag' | 'medal' | 'route' | 'users' | 'play';
	photos: Photo[];
};

export type Edition = { year: number; edition: number; events: EditionEvent[] };

export const EDITIONS: Edition[] = [
	{
		year: 2026,
		edition: 5,
		events: [
			{
				key: 'race26',
				dateISO: '2026-01-31',
				icon: 'flag',
				photos: [
					ph(
						'2026/start-arch',
						'Confetti over the start arch before dawn, 2026',
						'भोर से पहले स्टार्ट गेट पर उड़ते कॉन्फ़ेटी, 2026'
					),
					ph(
						'2026/drummers',
						'Madar drummers in traditional dress cheering runners on the route',
						'रास्ते पर पारंपरिक वेशभूषा में मांदर बजाते कलाकार'
					),
					ph(
						'2026/forest-runner',
						'A runner alone on a misty forest road',
						'धुंध भरी जंगल की सड़क पर एक धावक'
					),
					ph(
						'2026/finish-cross',
						'A runner crossing the painted finish line',
						'रंगी हुई फ़िनिश लाइन पार करता धावक'
					),
					ph(
						'2026/welcome-line',
						'Women in traditional dress lining the route',
						'रास्ते के किनारे पारंपरिक वेशभूषा में खड़ी महिलाएँ'
					),
					ph(
						'2026/warmup-crowd',
						'Young runners in race T-shirts cheering at the warm-up',
						'वार्म-अप में जोश से भरे युवा धावक'
					),
					ph(
						'2026/aerial-start',
						'Aerial view of the start area lit up at night',
						'रात में रोशन स्टार्ट क्षेत्र का ड्रोन दृश्य'
					),
					ph('2026/start-line', 'Runners packed at the start line', 'स्टार्ट लाइन पर जुटे धावक'),
					ph('2026/warmup-lasers', 'Warm-up session under green lasers', 'हरी लेज़र रोशनी में वार्म-अप'),
					ph(
						'2026/cycle-escort',
						'Lead runners escorted by cyclists through the forest',
						'जंगल से गुज़रते अग्रणी धावक और साइकिल एस्कॉर्ट'
					),
					ph(
						'2026/finish-arch',
						'The thatched half marathon finish arch',
						'हाफ़ मैराथन का पत्तों से सजा फ़िनिश गेट'
					),
					ph(
						'2026/finish-painted',
						'A runner approaching the finish between crowds',
						'दर्शकों के बीच फ़िनिश की ओर बढ़ता धावक'
					),
					ph(
						'2026/leaf-runner',
						'A runner holding a leaf as he races past spectators',
						'दर्शकों के पास से गुज़रता धावक'
					),
					ph(
						'2026/elder-blessing',
						'A village elder in a red turban welcoming runners',
						'लाल पगड़ी में गाँव के बुज़ुर्ग धावकों का स्वागत करते हुए'
					),
					ph(
						'2026/winner-smile',
						'A smiling finisher with his medal',
						'पदक के साथ मुस्कुराता धावक',
						true
					),
					ph(
						'2026/woman-runner',
						'A woman runner pushing towards the finish',
						'फ़िनिश की ओर बढ़ती महिला धावक'
					),
					ph('2026/red-carpet', 'A runner on the red carpet finish', 'रेड कार्पेट फ़िनिश पर धावक'),
					ph(
						'2026/finisher-wall',
						'Runners posing at the 21K finisher wall',
						'21K फ़िनिशर वॉल पर धावक'
					),
					ph('2026/prize', 'A winner receiving her prize cheque', 'पुरस्कार राशि का चेक लेती विजेता')
				]
			},
			{
				key: 'mini26',
				dateISO: '2025-12-14',
				icon: 'route',
				photos: [
					ph(
						'2026/mini-warmup',
						'Hundreds of children warming up before the mini marathon',
						'मिनी मैराथन से पहले वार्म-अप करते सैकड़ों बच्चे'
					),
					ph(
						'2026/mini-start',
						'The 10 km mini marathon start line',
						'10 किमी मिनी मैराथन की स्टार्ट लाइन'
					),
					ph('2026/mini-finish', 'A runner breaking the finish tape', 'फ़िनिश टेप तोड़ता धावक'),
					ph(
						'2026/mini-runner',
						'A runner on the green finish carpet',
						'हरे कार्पेट पर फ़िनिश करता धावक'
					),
					ph(
						'2026/mini-crowd',
						'Students gathered for the mini marathon',
						'मिनी मैराथन के लिए जुटे विद्यार्थी'
					)
				]
			}
		]
	},
	{
		year: 2025,
		edition: 4,
		events: [
			{
				key: 'race25',
				dateISO: '2025-03-02',
				icon: 'flag',
				photos: [
					ph(
						'2025/confetti-runner',
						'A runner finishing through confetti',
						'कॉन्फ़ेटी के बीच फ़िनिश करता धावक'
					),
					ph(
						'2025/arms-wide',
						'A runner with arms wide open at the finish',
						'फ़िनिश पर बाहें फैलाए धावक'
					),
					ph(
						'2025/night-pack',
						'Runners passing women in traditional dress before sunrise',
						'सूर्योदय से पहले पारंपरिक वेशभूषा वाली महिलाओं के पास से गुज़रते धावक'
					),
					ph(
						'2025/school-flags',
						'Schoolchildren with flags cheering a runner',
						'झंडे लिए स्कूली बच्चे धावक का उत्साह बढ़ाते हुए'
					),
					ph('2025/dawn-escort', 'Lead runners escorted at dawn', 'भोर में एस्कॉर्ट के साथ अग्रणी धावक'),
					ph(
						'2025/misty-finish',
						'Runners arriving through the morning mist',
						'सुबह की धुंध से आते धावक'
					),
					ph(
						'2025/woman-confetti',
						'A woman runner finishing through confetti',
						'कॉन्फ़ेटी के बीच फ़िनिश करती महिला धावक'
					),
					ph('2025/tribal-dancers', 'Dancers in traditional headdress', 'पारंपरिक मुकुट में नर्तक', true),
					ph(
						'2025/dance-ground',
						'A traditional dance troupe performing at the venue',
						'आयोजन स्थल पर पारंपरिक नृत्य दल'
					),
					ph('2025/finish-10k', 'Runners at the 10 km finish', '10 किमी फ़िनिश पर धावक'),
					ph(
						'2025/smiling-runners',
						'Two finishers smiling with their bibs',
						'बिब के साथ मुस्कुराते दो धावक'
					),
					ph(
						'2025/flag-group',
						'Runners and organisers with the national flag',
						'तिरंगे के साथ धावक और आयोजक'
					),
					ph(
						'2025/medal-group',
						'Finishers celebrating with their medals',
						'पदक के साथ जश्न मनाते धावक'
					),
					ph(
						'2025/prize-stage',
						'Winners with trophies at the closing ceremony',
						'समापन समारोह में ट्रॉफ़ी के साथ विजेता'
					)
				]
			},
			{
				key: 'night25',
				dateISO: '2025-02-28',
				icon: 'play',
				photos: [
					ph(
						'2025/night-singer',
						'A folk singer in a feathered headdress on stage',
						'पंखों वाले मुकुट में मंच पर लोक गायक'
					),
					ph(
						'2025/night-stage',
						'The main stage lit up for the cultural night',
						'सांस्कृतिक संध्या के लिए रोशन मुख्य मंच'
					),
					ph('2025/night-guitar', 'A guitarist performing on stage', 'मंच पर गिटार बजाते कलाकार'),
					ph(
						'2025/night-crowd',
						'The crowd cheering at the cultural night',
						'सांस्कृतिक संध्या में झूमते दर्शक'
					),
					ph('2025/night-pyro', 'Sparklers lighting the stage', 'मंच पर आतिशबाज़ी'),
					ph(
						'2025/night-troupe',
						'Performers and artists together on stage',
						'मंच पर एक साथ कलाकार'
					),
					ph(
						'2025/night-performers',
						'Artists in traditional dress greeting the audience',
						'पारंपरिक वेशभूषा में दर्शकों का अभिवादन करते कलाकार'
					),
					ph('2025/night-flames', 'Flame effects during a performance', 'प्रस्तुति के दौरान आग की लपटें'),
					ph('2025/night-dusk', 'The stage at dusk before the show', 'शो से पहले शाम के समय मंच')
				]
			},
			{
				key: 'kutul25',
				dateISO: '2025-02-13',
				icon: 'users',
				photos: [
					ph(
						'2025/kutul-pack',
						'Young runners charging down a red dirt road in Kutul',
						'कुतुल में लाल मिट्टी की सड़क पर दौड़ते युवा'
					),
					ph(
						'2025/kutul-elders',
						'Village elders in marathon T-shirts',
						'मैराथन टी-शर्ट में गाँव की बुज़ुर्ग महिलाएँ'
					),
					ph('2025/kutul-runners', 'Runners on a forest track in Kutul', 'कुतुल के जंगली रास्ते पर धावक'),
					ph('2025/kutul-gate', 'Runners lined up at the village gate', 'गाँव के द्वार पर कतार में धावक')
				]
			},
			{
				key: 'mini25',
				dateISO: '2025-01-19',
				icon: 'route',
				photos: [
					ph(
						'2025/mini-pack',
						'Girls sprinting off the start line',
						'स्टार्ट लाइन से तेज़ी से निकलती लड़कियाँ'
					),
					ph('2025/mini-girls', 'Young women runners with their bibs', 'बिब पहने युवा महिला धावक'),
					ph(
						'2025/mini-cheer',
						'Runners celebrating at the start and finish arch',
						'स्टार्ट/फ़िनिश गेट पर जश्न मनाते धावक'
					),
					ph(
						'2025/mini-start',
						'Runners setting off in the 10 km mini marathon',
						'10 किमी मिनी मैराथन में दौड़ शुरू करते धावक'
					)
				]
			}
		]
	}
];

const event = (key: string) => EDITIONS.flatMap((e) => e.events).find((e) => e.key === key)!;

/** Marquees need enough frames to cover a wide screen; repeat short sets. */
const fill = (photos: Photo[], min = 8) =>
	Array.from({ length: Math.max(min, photos.length) }, (_, i) => photos[i % photos.length]);

/** Home "More than a race": the side events around race day, one scrolling row each. */
export const SIDE_EVENTS = [
	{
		key: 'night25',
		title: 'ed.night25.title',
		desc: 'ed.night25.desc',
		dates: [event('night25').dateISO],
		photos: event('night25').photos
	},
	{
		key: 'mini26',
		title: 'home.side_mini_title',
		desc: 'home.side_mini_desc',
		dates: [event('mini25').dateISO, event('mini26').dateISO],
		photos: [...event('mini26').photos, ...event('mini25').photos]
	},
	{
		key: 'kutul25',
		title: 'ed.kutul25.title',
		desc: 'ed.kutul25.desc',
		dates: [event('kutul25').dateISO],
		photos: event('kutul25').photos
	}
].map((s) => ({ ...s, photos: fill(s.photos, 6) }));

/** Home "Past editions": each recent edition's race-day photos as a scrolling row. */
export const PAST_ROWS = EDITIONS.map((e) => {
	const race = e.events.find((ev) => ev.icon === 'flag')!;
	return {
		year: e.year,
		edition: e.edition,
		dateISO: race.dateISO,
		key: race.key,
		photos: fill(race.photos)
	};
});

import type { GalleryPhoto } from '$lib/ui';

export const toGallery = (photos: Photo[], locale: Locale): GalleryPhoto[] =>
	photos.map((p) => ({ thumb: photoSrc(p, 'sm'), src: photoSrc(p), alt: p.alt[locale] }));
