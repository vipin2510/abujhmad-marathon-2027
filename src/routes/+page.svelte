<script lang="ts">
	import { Head } from '$lib/ui';
	import { HOME_SECTIONS } from '$lib/content/home';
	import { EVENT, PRICING } from '$lib/config/event';

	const SITE = 'https://www.runabhujhmad.in';
	const seoDesc =
		"AbujhMAD Marathon 2027 (6th Edition) — Central India's biggest half marathon with a ₹15 lakh prize pool. 21 km, 10 km and Legend Run in Narayanpur, Chhattisgarh on 27 December 2026. Free for Narayanpur district runners. Register now at runabhujhmad.in.";

	// Event structured data for rich search results.
	const jsonLd = JSON.stringify({
		'@context': 'https://schema.org',
		'@type': 'SportsEvent',
		name: `${EVENT.name} ${EVENT.year} — ${EVENT.edition}`,
		sport: 'Running / Half Marathon',
		startDate: EVENT.dateISO,
		eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
		eventStatus: 'https://schema.org/EventScheduled',
		description: seoDesc,
		image: [`${SITE}/img/hero/hero.jpg`, `${SITE}/img/logo-primary.png`],
		url: SITE,
		location: {
			'@type': 'Place',
			name: `${EVENT.startPoint}, ${EVENT.venue}`,
			address: {
				'@type': 'PostalAddress',
				addressLocality: 'Narayanpur',
				addressRegion: 'Chhattisgarh',
				addressCountry: 'IN'
			}
		},
		organizer: {
			'@type': 'Organization',
			name: 'Narayanpur Administration & Police',
			url: SITE
		},
		offers: {
			'@type': 'Offer',
			price: String(PRICING.registrationFee),
			priceCurrency: 'INR',
			url: `${SITE}/register`,
			availability: 'https://schema.org/InStock'
		}
	});
</script>

<Head title="6th Edition Half Marathon · Narayanpur" description={seoDesc} image="/img/hero/hero.jpg" />

<svelte:head>
	{@html `<script type="application/ld+json">${jsonLd}<\/script>`}
</svelte:head>

{#each HOME_SECTIONS as Section, i (i)}
	<Section />
{/each}
