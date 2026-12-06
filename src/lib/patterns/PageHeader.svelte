<!-- PageHeader — the title band at the top of every inner page. -->
<script lang="ts">
	import { Section, VStack, Text } from '$lib/ui';

	let { title, lead }: { title: string; lead?: string } = $props();
</script>

<Section size="wide" paddingY={{ base: 'xl', md: '2xl' }} border="bottom">
	<VStack spacing="sm" align="start">
		<Text variant="title" as="h1">{title}</Text>
		{#if lead}<Text tone="muted" measure>{lead}</Text>{/if}
	</VStack>
</Section>
