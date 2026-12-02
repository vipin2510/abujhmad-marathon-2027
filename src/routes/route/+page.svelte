<script lang="ts">
	import PageTitle from '$lib/components/PageTitle.svelte';
	import { t } from '$lib/i18n';
	import { EVENT } from '$lib/config/event';
</script>

<svelte:head><title>Route — {EVENT.name} {EVENT.year}</title></svelte:head>

<PageTitle title={$t('nav.route')} subtitle={`${EVENT.startPoint}, ${EVENT.venue}`} />

<section class="mx-auto max-w-4xl px-4 py-14">
	<div class="mad-card mad-grain flex aspect-video items-center justify-center overflow-hidden">
		<!-- TODO(2027): replace with the official 2027 route map image / embedded map -->
		<div class="text-center">
			<div class="text-5xl">🗺️</div>
			<p class="mt-4 text-mad-sand/70">21 KM Half Marathon route map</p>
			<p class="text-sm text-mad-sand/50">Official 2027 map coming soon</p>
		</div>
	</div>

	<div class="mt-8 grid gap-4 sm:grid-cols-3">
		<div class="mad-card p-5 text-center">
			<div class="font-display text-3xl font-black text-mad-mint">21 KM</div>
			<div class="mt-1 text-sm text-mad-sand/60">Distance</div>
		</div>
		<div class="mad-card p-5 text-center">
			<div class="font-display text-3xl font-black text-mad-mint">06:00</div>
			<div class="mt-1 text-sm text-mad-sand/60">Flag-off</div>
		</div>
		<div class="mad-card p-5 text-center">
			<div class="font-display text-3xl font-black text-mad-mint">4+</div>
			<div class="mt-1 text-sm text-mad-sand/60">Refreshment points</div>
		</div>
	</div>
</section>
