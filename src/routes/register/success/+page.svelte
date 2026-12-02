<script lang="ts">
	import { page } from '$app/state';
	import RegBar from '$lib/components/RegBar.svelte';
	import { t } from '$lib/i18n';
	import { EVENT } from '$lib/config/event';

	const id = $derived(page.url.searchParams.get('id') ?? '');
</script>

<svelte:head><title>Registered! — {EVENT.name} {EVENT.year}</title></svelte:head>

<RegBar />

<div class="mx-auto max-w-md px-4 py-16 text-center">
	<div class="text-6xl">🎉</div>
	<h1 class="mt-4 font-display text-3xl font-black text-mad-mint">{$t('reg.success_title')}</h1>
	<p class="mt-4 text-mad-sand/80">{$t('reg.success_body')}</p>
	<div class="mad-card mx-auto mt-3 inline-block px-8 py-4">
		<span class="font-display text-4xl font-black tracking-widest text-mad-sand">{id}</span>
	</div>
	<p class="mt-6 text-sm text-mad-sand/70">{$t('reg.success_note')}</p>
	<p class="mt-2 text-sm text-mad-sand/60">
		{EVENT.dateLabel} · {EVENT.startPoint}, {EVENT.venue}
	</p>
	<a href="/" class="btn-outline mt-8">{$t('nav.home')}</a>
</div>
