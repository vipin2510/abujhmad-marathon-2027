<script lang="ts">
	import { Head, Section, VStack, Text } from '$lib/ui';
	import PageHeader from '$lib/patterns/PageHeader.svelte';
	import type { LegalDoc } from '$lib/content/legal';

	let { doc }: { doc: LegalDoc } = $props();
</script>

<Head title={doc.title} description={doc.lead} />
<PageHeader title={doc.title} lead={doc.lead} />

<Section size="prose">
	<VStack spacing="2xl">
		{#each doc.sections as section (section.heading ?? section.body[0])}
			<VStack spacing="sm">
				{#if section.heading}
					<Text variant="heading" as="h2">{section.heading}</Text>
				{/if}
				{#each section.body as para (para)}
					<Text tone="muted" measure>{para}</Text>
				{/each}
			</VStack>
		{/each}
		<Text variant="caption" tone="subtle">Last updated: {doc.updated}</Text>
	</VStack>
</Section>
