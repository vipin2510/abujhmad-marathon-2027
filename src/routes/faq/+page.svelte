<script lang="ts">
	import PageTitle from '$lib/components/PageTitle.svelte';
	import { t } from '$lib/i18n';
	import { EVENT, FAQ } from '$lib/config/event';

	let openIdx = $state<number | null>(0);
	const toggle = (i: number) => (openIdx = openIdx === i ? null : i);
</script>

<svelte:head><title>FAQ — {EVENT.name} {EVENT.year}</title></svelte:head>

<PageTitle title={$t('nav.faq')} />

<section class="mx-auto max-w-2xl px-4 py-14">
	<div class="space-y-3">
		{#each FAQ as item, i (i)}
			<div class="mad-card overflow-hidden">
				<button
					class="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
					onclick={() => toggle(i)}
					aria-expanded={openIdx === i}
				>
					<span class="font-bold text-mad-sand">{item.q}</span>
					<span class="text-mad-mint text-xl">{openIdx === i ? '−' : '+'}</span>
				</button>
				{#if openIdx === i}
					<p class="border-t border-mad-line px-5 py-4 text-mad-sand/75">{item.a}</p>
				{/if}
			</div>
		{/each}
	</div>
</section>
