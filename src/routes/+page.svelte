<script lang="ts">
	import { t } from '$lib/i18n';
	import { EVENT, PRIZE_TOTAL_LABEL } from '$lib/config/event';
	import Countdown from '$lib/components/Countdown.svelte';

	const highlights = [
		{ icon: '🌿', title: 'home.h1_title', body: 'home.h1_body' },
		{ icon: '🎟️', title: 'home.h2_title', body: 'home.h2_body' },
		{ icon: '🏆', title: 'home.h3_title', body: 'home.h3_body' }
	];
</script>

<svelte:head>
	<title>{EVENT.name} {EVENT.year} — {EVENT.edition}</title>
	<meta
		name="description"
		content="Register for the AbujhMAD Marathon 2027 in Narayanpur, Chhattisgarh. Free for local runners. 21 KM half marathon."
	/>
</svelte:head>

<!-- Hero -->
<section class="mad-grain relative overflow-hidden">
	<div class="mx-auto max-w-5xl px-4 pt-14 pb-16 text-center sm:pt-20 sm:pb-24">
		<p class="mb-4 inline-block rounded-full border border-mad-mint/40 px-4 py-1 text-sm font-bold text-mad-mint">
			{$t('home.edition')}
		</p>
		<img
			src="/img/logo-primary.png"
			alt="AbujhMAD Marathon 2027"
			class="mx-auto w-full max-w-3xl"
			fetchpriority="high"
		/>
		<p class="mx-auto mt-6 max-w-2xl text-lg text-mad-sand/80 sm:text-xl">
			{$t('home.tagline')}
		</p>
		<p class="mt-2 text-base text-mad-sand/60">{EVENT.dateLabel} · {EVENT.venue}</p>

		<div class="mt-8 flex flex-col items-center gap-2">
			<a href="/register" class="btn-primary w-full max-w-xs text-lg">{$t('home.cta')}</a>
			<span class="text-sm text-mad-sand/60">{$t('home.cta_sub')}</span>
		</div>

		<div class="mt-12">
			<p class="mb-4 text-sm font-semibold tracking-wide text-mad-sand/60 uppercase">
				{$t('home.countdown')}
			</p>
			<Countdown />
		</div>
	</div>
</section>

<!-- Stats strip -->
<section class="border-y border-mad-line bg-mad-ink-soft">
	<div class="mx-auto grid max-w-5xl grid-cols-3 divide-x divide-mad-line">
		{#each [{ v: '10,000+', l: 'home.stats_runners' }, { v: PRIZE_TOTAL_LABEL, l: 'home.stats_prize' }, { v: '6th', l: 'home.stats_edition' }] as s (s.l)}
			<div class="px-3 py-8 text-center">
				<div class="font-display text-2xl font-black text-mad-mint sm:text-4xl">{s.v}</div>
				<div class="mt-1 text-xs text-mad-sand/60 sm:text-sm">{$t(s.l)}</div>
			</div>
		{/each}
	</div>
</section>

<!-- About -->
<section class="mx-auto max-w-5xl px-4 py-16">
	<div class="grid items-center gap-8 md:grid-cols-2">
		<div>
			<h2 class="text-3xl font-black text-mad-sand sm:text-4xl">{$t('home.about_title')}</h2>
			<p class="mt-4 text-lg leading-relaxed text-mad-sand/75">{$t('home.about_body')}</p>
			<a href="/about" class="btn-outline mt-6">{$t('nav.about')}</a>
		</div>
		<div class="mad-card mad-grain aspect-video overflow-hidden">
			<img src="/img/logo-blue.png" alt="AbujhMAD" class="h-full w-full object-contain p-6" />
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

<!-- CTA band -->
<section class="mad-grain">
	<div class="mx-auto max-w-4xl px-4 py-16 text-center">
		<h2 class="text-3xl font-black text-mad-sand sm:text-4xl">{$t('home.tagline')}</h2>
		<a href="/register" class="btn-primary mt-6 text-lg">{$t('home.cta')}</a>
	</div>
</section>
