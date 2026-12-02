<script lang="ts">
	import PageTitle from '$lib/components/PageTitle.svelte';
	import { t } from '$lib/i18n';
	import { EVENT, PRIZE_CATEGORIES, PRIZE_TOTAL_LABEL } from '$lib/config/event';

	const ordinal = (n: number) => {
		const s = ['th', 'st', 'nd', 'rd'];
		const v = n % 100;
		return n + (s[(v - 20) % 10] || s[v] || s[0]);
	};
</script>

<svelte:head><title>Prizes — {EVENT.name} {EVENT.year}</title></svelte:head>

<PageTitle title={$t('nav.prizes')} subtitle={`Total prize pool ${PRIZE_TOTAL_LABEL}`} />

<section class="mx-auto max-w-5xl px-4 py-14">
	<div class="grid gap-6 lg:grid-cols-3">
		{#each PRIZE_CATEGORIES as cat (cat.category)}
			<div class="mad-card overflow-hidden">
				<div class="border-b border-mad-line bg-mad-ink-soft px-5 py-4">
					<h3 class="font-display text-xl font-black text-mad-mint">{cat.category}</h3>
				</div>
				<ul class="divide-y divide-mad-line">
					{#each cat.prizes as prize, i (i)}
						<li class="flex items-center justify-between px-5 py-3">
							<span class="text-sm font-semibold text-mad-sand/70">{ordinal(i + 1)}</span>
							<span class="font-bold text-mad-sand">₹{prize.toLocaleString('en-IN')}</span>
						</li>
					{/each}
				</ul>
			</div>
		{/each}
	</div>
	<p class="mt-8 text-center text-sm text-mad-sand/50">
		Prize structure for the 6th edition. Final amounts subject to organiser confirmation.
	</p>
</section>
