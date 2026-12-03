<script lang="ts">
	import PageTitle from '$lib/components/PageTitle.svelte';
	import { t } from '$lib/i18n';
	import { EVENT } from '$lib/config/event';
</script>

<svelte:head><title>About — {EVENT.name} {EVENT.year}</title></svelte:head>

<PageTitle title={$t('nav.about')} subtitle={$t('home.tagline')} />

<section class="mx-auto max-w-4xl px-4 py-14">
	<div class="mad-card mb-8 overflow-hidden">
		<img src="/img/gallery/g4.jpg" alt="AbujhMAD Marathon participants, Narayanpur" class="aspect-[16/7] w-full object-cover" />
	</div>
	<p class="mx-auto max-w-3xl text-lg leading-relaxed text-mad-sand/80">{$t('home.about_body')}</p>

	<div class="mt-10 grid gap-5 sm:grid-cols-2">
		<div class="mad-card p-6">
			<h3 class="text-lg font-bold text-mad-mint">{$t('nav.schedule')}</h3>
			<p class="mt-2 text-mad-sand/75">{EVENT.dateLabel}</p>
			<p class="text-mad-sand/75">{EVENT.startPoint}, {EVENT.venue}</p>
		</div>
		<div class="mad-card p-6">
			<h3 class="text-lg font-bold text-mad-mint">{$t('reg.category')}</h3>
			<p class="mt-2 text-mad-sand/75">21 KM Half Marathon — Open, Narayanpur & Bastar categories.</p>
		</div>
	</div>

	<div class="mt-10 text-center">
		<a href="/register" class="btn-primary text-lg">{$t('home.cta')}</a>
	</div>
</section>
