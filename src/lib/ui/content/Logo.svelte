<!-- Logo — swaps to the blue-ink artwork on light backgrounds. -->
<script lang="ts">
	let {
		size = 'md',
		onMedia = false
	}: { size?: 'sm' | 'md' | 'lg' | 'xl'; onMedia?: boolean } = $props();

	const H = { sm: 'h-11', md: 'h-14', lg: 'h-20', xl: 'h-28 sm:h-40' };
	const alt = 'AbujhMAD Marathon 2027';
</script>

{#if onMedia}
	<img src="/img/brand/logo-dark.png" {alt} class="{H[size]} w-auto" />
{:else}
	<img src="/img/brand/logo-dark.png" {alt} class="only-dark {H[size]} w-auto" />
	<img src="/img/brand/logo-light.png" {alt} class="only-light {H[size]} w-auto" />
{/if}
