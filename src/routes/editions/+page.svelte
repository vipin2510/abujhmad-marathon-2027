<script lang="ts">
	import { Head, Section, VStack } from '$lib/ui';
	import PageHeader from '$lib/patterns/PageHeader.svelte';
	import SectionHeading from '$lib/patterns/SectionHeading.svelte';
	import EditionTimeline from '$lib/patterns/EditionTimeline.svelte';
	import EditionShowcase from '$lib/patterns/EditionShowcase.svelte';
	import RegisterBand from '$lib/patterns/RegisterBand.svelte';
	import { EDITIONS } from '$lib/content/editions';
	import { t } from '$lib/i18n';
</script>

<Head title={$t('nav.editions')} description={$t('ed.lead')} />
<PageHeader title={$t('nav.editions')} lead={$t('ed.lead')} />

<Section size="wide">
	<VStack spacing="xl">
		<SectionHeading title={$t('ed.timeline_title')} lead={$t('ed.timeline_lead')} />
		<EditionTimeline />
	</VStack>
</Section>

{#each EDITIONS as edition (edition.year)}
	<EditionShowcase {edition} />
{/each}

<RegisterBand />
