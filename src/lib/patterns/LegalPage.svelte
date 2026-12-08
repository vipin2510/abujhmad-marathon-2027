<script lang="ts">
	import { Head, Section, VStack, Text } from '$lib/ui';
	import PageHeader from '$lib/patterns/PageHeader.svelte';
	import { locale } from '$lib/i18n';
	import type { BilingualDoc } from '$lib/content/legal';

	let { docs }: { docs: BilingualDoc } = $props();
	const doc = $derived(docs[$locale]);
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
		<Text variant="caption" tone="subtle">{doc.updated}</Text>
	</VStack>
</Section>
