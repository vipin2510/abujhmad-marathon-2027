<!--
  RegistrationLayout — the form on the left, the summary pinned on the right
  (desktop). On phones the aside is hidden; pages show the summary inline.
-->
<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Grid, GridItem, Box, Show } from '$lib/ui';

	let { aside, children }: { aside: Snippet; children: Snippet } = $props();
</script>

<Grid columns={{ base: 1, lg: 3 }} spacing={{ base: 'xl', lg: '2xl' }} align="start">
	<GridItem span={{ base: 1, lg: 2 }}>{@render children()}</GridItem>
	<Show above="lg">
		<Box sticky="belowHeader">{@render aside()}</Box>
	</Show>
</Grid>
