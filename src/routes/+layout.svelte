<script lang="ts">
	import '../app.css';
	import { page } from '$app/state';
	import { Box, VStack } from '$lib/ui';
	import SiteHeader from '$lib/patterns/SiteHeader.svelte';
	import SiteFooter from '$lib/patterns/SiteFooter.svelte';
	import MobileRegisterBar from '$lib/patterns/MobileRegisterBar.svelte';

	let { children } = $props();

	// The registration flow and admin dashboard have their own focused chrome.
	const bare = $derived(
		page.url.pathname.startsWith('/register') || page.url.pathname.startsWith('/dashboard')
	);
</script>

{#if bare}
	{@render children()}
{:else}
	<VStack spacing="none" height="screen">
		<SiteHeader />
		<Box as="main" grow>{@render children()}</Box>
		<SiteFooter />
		<MobileRegisterBar />
	</VStack>
{/if}
