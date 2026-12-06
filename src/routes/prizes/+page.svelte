<script lang="ts">
	import { Head, Section, VStack, Grid, Text } from '$lib/ui';
	import PageHeader from '$lib/patterns/PageHeader.svelte';
	import PrizeTable from '$lib/patterns/PrizeTable.svelte';
	import { PRIZE_CATEGORIES, PRIZE_TOTAL_LAKH } from '$lib/config/event';
	import { t } from '$lib/i18n';

	const lead = $derived($t('prizes.lead', { total: $t('common.lakh', { n: PRIZE_TOTAL_LAKH }) }));
</script>

<Head title={$t('nav.prizes')} description={lead} />
<PageHeader title={$t('nav.prizes')} {lead} />

<Section size="wide">
	<VStack spacing="lg">
		<Grid columns={{ base: 1, md: 2, lg: 3 }} spacing="lg" align="start">
			{#each PRIZE_CATEGORIES as cat (cat.key)}
				<PrizeTable title={$t(cat.key)} prizes={cat.prizes} />
			{/each}
		</Grid>
		<Text variant="caption" tone="muted">{$t('prizes.note')}</Text>
	</VStack>
</Section>
