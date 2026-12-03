<script lang="ts">
	import { t } from '$lib/i18n';
	import { EVENT, PRIZE_TOTAL_LABEL } from '$lib/config/event';
	import Partners from '$lib/components/Partners.svelte';
	import RunnerDivider from '$lib/components/RunnerDivider.svelte';

	const highlights = [
		{ icon: '🌿', title: 'home.h1_title', body: 'home.h1_body' },
		{ icon: '🎟️', title: 'home.h2_title', body: 'home.h2_body' },
		{ icon: '🏆', title: 'home.h3_title', body: 'home.h3_body' }
	];

	const galleryPreview = [
		'/img/gallery/g2.jpg',
		'/img/gallery/g3.jpg',
		'/img/gallery/g1.jpg',
		'/img/gallery/g4.jpg'
	];
</script>

<svelte:head>
	<title>{EVENT.name} {EVENT.year} — {EVENT.edition}</title>
	<meta
		name="description"
		content="Register for the AbujhMAD Marathon 2027 in Narayanpur, Chhattisgarh. Free for local runners. 21 KM half marathon."
	/>
</svelte:head>

<!-- Hero with real Bastar landscape -->
<section class="relative flex min-h-[90vh] items-center justify-center overflow-hidden">
	<img
		src="/img/hero/hero.jpg"
		alt="AbujhMAD Marathon runners, Narayanpur"
		class="absolute inset-0 h-full w-full object-cover"
		fetchpriority="high"
	/>
	<div class="absolute inset-0 bg-gradient-to-b from-mad-ink/80 via-mad-ink/55 to-mad-ink"></div>

	<div class="relative z-10 mx-auto max-w-4xl px-4 py-16 text-center">
		<p class="mb-5 inline-block rounded-full border border-mad-mint/50 bg-mad-ink/40 px-4 py-1 text-sm font-bold text-mad-mint backdrop-blur-sm">
			{$t('home.edition')}
		</p>
		<img
			src="/img/logo-primary.png"
			alt="AbujhMAD Marathon 2027"
			class="mx-auto w-full max-w-2xl drop-shadow-2xl"
		/>
		<p class="mx-auto mt-6 max-w-2xl text-xl font-medium text-white sm:text-2xl">
			{$t('home.tagline')}
		</p>
		<p class="mt-2 text-base text-mad-sand/80">📅 {EVENT.dateLabel} · 📍 {EVENT.venue}</p>

		<div class="mt-9 flex flex-col items-center gap-2">
			<a href="/register" class="btn-primary w-full max-w-xs text-lg">{$t('home.cta')}</a>
			<span class="text-sm text-mad-sand/70">{$t('home.cta_sub')}</span>
		</div>
	</div>
</section>

<!-- Stats strip -->
<section class="border-b border-mad-line bg-mad-ink-soft">
	<div class="mx-auto grid max-w-5xl grid-cols-3 divide-x divide-mad-line">
		{#each [{ v: '10,000+', l: 'home.stats_runners' }, { v: PRIZE_TOTAL_LABEL, l: 'home.stats_prize' }, { v: '6th', l: 'home.stats_edition' }] as s (s.l)}
			<div class="px-3 py-8 text-center">
				<div class="font-display text-2xl font-black text-mad-mint sm:text-4xl">{s.v}</div>
				<div class="mt-1 text-xs text-mad-sand/60 sm:text-sm">{$t(s.l)}</div>
			</div>
		{/each}
	</div>
</section>

<RunnerDivider />

<!-- About with image -->
<section class="mx-auto max-w-5xl px-4 py-16">
	<div class="grid items-center gap-8 md:grid-cols-2">
		<div>
			<h2 class="text-3xl font-black text-mad-sand sm:text-4xl">{$t('home.about_title')}</h2>
			<p class="mt-4 text-lg leading-relaxed text-mad-sand/75">{$t('home.about_body')}</p>
			<a href="/about" class="btn-outline mt-6">{$t('nav.about')}</a>
		</div>
		<div class="mad-card overflow-hidden">
			<img src="/img/gallery/g1.jpg" alt="AbujhMAD Marathon winners, Narayanpur" class="aspect-[4/3] h-full w-full object-cover" />
		</div>
	</div>
</section>

<!-- Highlights -->
<section class="bg-mad-ink-soft">
	<div class="mx-auto max-w-5xl px-4 py-16">
		<h2 class="text-center text-3xl font-black text-mad-sand sm:text-4xl">
			{$t('home.highlights_title')}
		</h2>
		<div class="mt-10 grid gap-5 md:grid-cols-3">
			{#each highlights as h (h.title)}
				<div class="mad-card p-6">
					<div class="text-4xl">{h.icon}</div>
					<h3 class="mt-4 text-xl font-bold text-mad-mint">{$t(h.title)}</h3>
					<p class="mt-2 text-mad-sand/75">{$t(h.body)}</p>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- Video -->
<section class="bg-mad-ink">
	<div class="mx-auto max-w-5xl px-4 py-16">
		<h2 class="text-center text-3xl font-black text-mad-sand sm:text-4xl">{$t('home.watch_title')}</h2>
		<p class="mt-2 text-center text-mad-sand/70">{$t('home.watch_sub')}</p>
		<div class="mad-card mt-8 overflow-hidden">
			<!-- svelte-ignore a11y_media_has_caption -->
			<video
				class="h-full w-full"
				src="/video/highlights.mp4"
				poster="/img/video-poster.jpg"
				controls
				playsinline
				preload="none"
			></video>
		</div>
	</div>
</section>

<!-- Gallery preview -->
<section class="mx-auto max-w-5xl px-4 py-16">
	<div class="flex items-end justify-between">
		<h2 class="text-3xl font-black text-mad-sand sm:text-4xl">{$t('nav.gallery')}</h2>
		<a href="/gallery" class="text-sm font-semibold text-mad-mint hover:underline">{$t('common.next')} →</a>
	</div>
	<div class="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
		{#each galleryPreview as src (src)}
			<div class="mad-card overflow-hidden">
				<img {src} alt="AbujhMAD" class="aspect-square h-full w-full object-cover transition-transform duration-300 hover:scale-105" />
			</div>
		{/each}
	</div>
</section>

<Partners />

<!-- CTA band -->
<section class="relative overflow-hidden border-t border-mad-line">
	<img src="/img/gallery/g3.jpg" alt="" class="absolute inset-0 h-full w-full object-cover" />
	<div class="absolute inset-0 bg-mad-ink/80"></div>
	<div class="relative z-10 mx-auto max-w-4xl px-4 py-20 text-center">
		<h2 class="text-3xl font-black text-white sm:text-4xl">{$t('home.tagline')}</h2>
		<a href="/register" class="btn-primary mt-6 text-lg">{$t('home.cta')}</a>
	</div>
</section>
