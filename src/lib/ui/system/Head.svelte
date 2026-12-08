<!-- Head — page <title>, description, Open Graph, Twitter card and canonical. -->
<script lang="ts">
	import { EVENT } from '$lib/config/event';
	import { page } from '$app/state';

	let { title, description, image }: { title?: string; description?: string; image?: string } =
		$props();

	const SITE = 'https://www.runabhujhmad.in';
	const DEFAULT_DESC =
		"AbujhMAD Marathon 2027 — Central India's biggest half marathon, ₹15 lakh prize pool. 21 km, 10 km & Legend Run in Narayanpur, Chhattisgarh. Free for Narayanpur district runners.";

	const full = $derived(
		title
			? `${title} | ${EVENT.name} ${EVENT.year}`
			: `${EVENT.name} ${EVENT.year} — ${EVENT.edition}`
	);
	const desc = $derived(description ?? DEFAULT_DESC);
	const img = $derived(image ?? '/img/logo-primary.png');
	const imgAbs = $derived(img.startsWith('http') ? img : SITE + img);
	const url = $derived(SITE + page.url.pathname);
</script>

<svelte:head>
	<title>{full}</title>
	<meta name="description" content={desc} />
	<link rel="canonical" href={url} />

	<meta property="og:type" content="website" />
	<meta property="og:site_name" content="{EVENT.name} {EVENT.year}" />
	<meta property="og:title" content={full} />
	<meta property="og:description" content={desc} />
	<meta property="og:image" content={imgAbs} />
	<meta property="og:url" content={url} />

	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={full} />
	<meta name="twitter:description" content={desc} />
	<meta name="twitter:image" content={imgAbs} />
</svelte:head>
