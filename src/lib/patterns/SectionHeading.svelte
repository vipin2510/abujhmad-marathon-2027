<!-- SectionHeading — a section's eyebrow, title, optional lead, optional action on the right. -->
<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Stack, VStack, Text } from '$lib/ui';

	let {
		eyebrow,
		title,
		lead,
		action
	}: { eyebrow?: string; title: string; lead?: string; action?: Snippet } = $props();
</script>

<Stack
	axis={{ base: 'v', sm: 'h' }}
	justify="between"
	align={{ base: 'start', sm: 'end' }}
	spacing="sm"
>
	<VStack spacing="xs" align="start">
		{#if eyebrow}<Text variant="label" tone="accent">{eyebrow}</Text>{/if}
		<Text variant="title">{title}</Text>
		{#if lead}<Text tone="muted" measure>{lead}</Text>{/if}
	</VStack>
	{#if action}{@render action()}{/if}
</Stack>
