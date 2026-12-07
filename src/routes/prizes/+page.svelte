<script lang="ts">
	import { Head, Section, VStack, HStack, Grid, Text, Divider } from '$lib/ui';
	import PageHeader from '$lib/patterns/PageHeader.svelte';
	import PrizeTable from '$lib/patterns/PrizeTable.svelte';
	import { PRIZE_GROUPS, PRIZE_TOTAL_LAKH } from '$lib/config/event';
	import { formatRupees } from '$lib/format';
	import { t } from '$lib/i18n';

	const total = $derived($t('common.lakh', { n: PRIZE_TOTAL_LAKH }));
	const lead = $derived($t('prizes.lead', { total }));
</script>

<Head title={$t('nav.prizes')} description={lead} />
<PageHeader title={$t('nav.prizes')} {lead} />

<Section size="wide">
	<VStack spacing={{ base: 'xl', md: '2xl' }}>
		{#each PRIZE_GROUPS as group, i (group.key)}
			{#if i > 0}<Divider />{/if}
			<VStack spacing="lg">
				<HStack justify="between" align="end" spacing="md" wrap>
					<Text variant="title" as="h2">{$t(group.key)}</Text>
					<VStack spacing="none" align="end">
						<Text variant="caption" tone="muted">{$t('prizes.group_total')}</Text>
						<Text variant="heading" as="p" tone="accent" tabular>{formatRupees(group.total)}</Text>
					</VStack>
				</HStack>
				<Grid columns={{ base: 1, md: 2 }} spacing="lg" align="start">
					{#each group.divisions as div (div.key)}
						<PrizeTable title={$t(div.key)} prizes={div.prizes} />
					{/each}
				</Grid>
			</VStack>
		{/each}
		<Text variant="caption" tone="muted">{$t('prizes.note', { total })}</Text>
	</VStack>
</Section>
