<script lang="ts">
	import PageTitle from '$lib/components/PageTitle.svelte';
	import { t } from '$lib/i18n';
	import { EVENT, SCHEDULE } from '$lib/config/event';
</script>

<svelte:head><title>Schedule — {EVENT.name} {EVENT.year}</title></svelte:head>

<PageTitle title={$t('nav.schedule')} subtitle={EVENT.dateLabel} />

<section class="mx-auto max-w-2xl px-4 py-14">
	<ol class="relative border-l-2 border-mad-line pl-6">
		{#each SCHEDULE as item (item.title)}
			<li class="mb-8 last:mb-0">
				<span class="absolute -left-[9px] mt-1.5 h-4 w-4 rounded-full border-2 border-mad-ink bg-mad-mint"></span>
				<div class="text-sm font-bold text-mad-mint">{item.time}</div>
				<h3 class="mt-1 text-lg font-bold text-mad-sand">{item.title}</h3>
				<p class="mt-1 text-mad-sand/70">{item.desc}</p>
			</li>
		{/each}
	</ol>
</section>
