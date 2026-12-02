<script lang="ts">
	import RegBar from '$lib/components/RegBar.svelte';
	import { t } from '$lib/i18n';
	import { EVENT } from '$lib/config/event';
</script>

<svelte:head><title>Register — {EVENT.name} {EVENT.year}</title></svelte:head>

<RegBar />

<div class="mx-auto max-w-2xl px-4 py-10">
	<h1 class="text-center font-display text-3xl font-black text-mad-sand">{$t('reg.title')}</h1>
	<p class="mt-2 text-center text-mad-sand/70">{$t('reg.choose')}</p>

	{#if EVENT.registrationStatus !== 'OPEN'}
		<div class="mad-card mt-8 p-6 text-center text-mad-sand/80">{$t('reg.closed')}</div>
	{:else}
		<div class="mt-8 grid gap-4 sm:grid-cols-2">
			<a href="/register/individual" class="mad-card group p-7 text-center hover:border-mad-mint">
				<div class="text-5xl">🏃</div>
				<h2 class="mt-4 text-xl font-bold text-mad-mint">{$t('reg.individual')}</h2>
				<p class="mt-1 text-sm text-mad-sand/70">{$t('reg.individual_sub')}</p>
			</a>
			<a href="/register/team" class="mad-card group p-7 text-center hover:border-mad-mint">
				<div class="text-5xl">👥</div>
				<h2 class="mt-4 text-xl font-bold text-mad-mint">{$t('reg.team')}</h2>
				<p class="mt-1 text-sm text-mad-sand/70">{$t('reg.team_sub')}</p>
			</a>
		</div>
	{/if}
</div>
