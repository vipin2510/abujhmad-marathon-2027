<script lang="ts">
	import { onMount } from 'svelte';
	import { t } from '$lib/i18n';
	import { EVENT } from '$lib/config/event';

	let { targetISO = EVENT.dateISO }: { targetISO?: string } = $props();

	let days = $state(0);
	let hours = $state(0);
	let mins = $state(0);
	let secs = $state(0);

	function tick() {
		const diff = new Date(targetISO).getTime() - Date.now();
		const clamped = Math.max(0, diff);
		days = Math.floor(clamped / 86400000);
		hours = Math.floor((clamped % 86400000) / 3600000);
		mins = Math.floor((clamped % 3600000) / 60000);
		secs = Math.floor((clamped % 60000) / 1000);
	}

	onMount(() => {
		tick();
		const id = setInterval(tick, 1000);
		return () => clearInterval(id);
	});

	const pad = (n: number) => String(n).padStart(2, '0');
</script>

<div class="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
	{#each [{ v: days, l: $t('home.days') }, { v: hours, l: $t('home.hours') }, { v: mins, l: $t('home.mins') }, { v: secs, l: $t('home.secs') }] as unit (unit.l)}
		<div class="mad-card min-w-[72px] px-4 py-3 text-center sm:min-w-[88px]">
			<div class="font-display text-3xl font-black text-mad-mint tabular-nums sm:text-4xl">
				{pad(unit.v)}
			</div>
			<div class="mt-1 text-[11px] font-semibold tracking-wide text-mad-sand/60 uppercase">
				{unit.l}
			</div>
		</div>
	{/each}
</div>
