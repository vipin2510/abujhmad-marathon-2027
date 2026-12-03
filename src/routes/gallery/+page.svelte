<script lang="ts">
	import PageTitle from '$lib/components/PageTitle.svelte';
	import { t } from '$lib/i18n';
	import { EVENT } from '$lib/config/event';

	const photos = [
		'/img/gallery/g1.jpg',
		'/img/gallery/g2.jpg',
		'/img/gallery/g3.jpg',
		'/img/gallery/g4.jpg',
		'/img/gallery/g5.jpg',
		'/img/gallery/g6.jpg',
		'/img/gallery/g7.jpg',
		'/img/gallery/g8.webp',
		'/img/gallery/g9.webp'
	];
</script>

<svelte:head><title>Gallery — {EVENT.name} {EVENT.year}</title></svelte:head>

<PageTitle title={$t('nav.gallery')} subtitle="Bastar — nature, culture & the run" />

<section class="mx-auto max-w-5xl px-4 py-14">
	<div class="columns-2 gap-3 sm:columns-3 [&>*]:mb-3">
		{#each photos as src (src)}
			<div class="mad-card overflow-hidden">
				<img {src} alt="AbujhMAD Marathon" class="w-full object-cover" loading="lazy" />
			</div>
		{/each}
	</div>
</section>
