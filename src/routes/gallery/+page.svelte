<script lang="ts">
	import PageTitle from '$lib/components/PageTitle.svelte';
	import { t } from '$lib/i18n';
	import { EVENT } from '$lib/config/event';

	// TODO(2027): replace emoji placeholders with real event photos in /static/img/gallery
	const tiles = ['🏃', '🥁', '🌄', '🏅', '🌿', '🎉', '👟', '🤝', '🏞️'];
</script>

<svelte:head><title>Gallery — {EVENT.name} {EVENT.year}</title></svelte:head>

<PageTitle title={$t('nav.gallery')} subtitle="Moments from past editions" />

<section class="mx-auto max-w-5xl px-4 py-14">
	<div class="grid grid-cols-2 gap-3 sm:grid-cols-3">
		{#each tiles as tile, i (i)}
			<div class="mad-card mad-grain flex aspect-square items-center justify-center text-5xl">
				{tile}
			</div>
		{/each}
	</div>
</section>
