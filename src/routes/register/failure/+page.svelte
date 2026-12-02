<script lang="ts">
	import RegBar from '$lib/components/RegBar.svelte';
	import { t } from '$lib/i18n';
	import { EVENT } from '$lib/config/event';
</script>

<svelte:head><title>Payment Failed — {EVENT.name} {EVENT.year}</title></svelte:head>

<RegBar />

<div class="mx-auto max-w-md px-4 py-16 text-center">
	<div class="text-6xl">😕</div>
	<h1 class="mt-4 font-display text-2xl font-black text-mad-sand">{$t('reg.fail_title')}</h1>
	<p class="mt-4 text-mad-sand/80">{$t('reg.fail_body')}</p>
	<a href="/register" class="btn-primary mt-8">{$t('home.cta')}</a>
</div>
