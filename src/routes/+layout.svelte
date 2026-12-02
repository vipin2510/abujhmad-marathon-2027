<script lang="ts">
	import '../app.css';
	import Header from '$lib/components/Header.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import { page } from '$app/state';

	let { children } = $props();

	// Registration flow gets a focused chrome-light layout
	const isRegister = $derived(page.url.pathname.startsWith('/register'));
</script>

<div class="flex min-h-dvh flex-col">
	{#if !isRegister}
		<Header />
	{/if}
	<main class="flex-1">
		{@render children()}
	</main>
	{#if !isRegister}
		<Footer />
	{/if}
</div>
