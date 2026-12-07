<!-- Head — page <title> and description in one place. -->
<script lang="ts">
	import { EVENT } from '$lib/config/event';

	let { title, description }: { title?: string; description?: string } = $props();
	const full = $derived(
		title ? `${title} | ${EVENT.name} ${EVENT.year}` : `${EVENT.name} ${EVENT.year}`
	);
</script>

<svelte:head>
	<title>{full}</title>
	{#if description}<meta name="description" content={description} />{/if}
	<meta property="og:title" content={full} />
</svelte:head>
