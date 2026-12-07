<!-- RaceFacts — four true facts about race day. No invented numbers. -->
<script lang="ts">
	import { Section, Grid, HStack, VStack, Icon, Text, type IconName } from '$lib/ui';
	import { EVENT, PRIZE_TOTAL_LAKH } from '$lib/config/event';
	import { formatDate, formatTime } from '$lib/format';
	import { t, locale } from '$lib/i18n';

	const facts = $derived<{ icon: IconName; value: string; label: string }[]>([
		{ icon: 'route', value: $t('common.km', { n: 21 }), label: $t('home.fact_distance') },
		{
			icon: 'calendar',
			value: formatDate(EVENT.dateISO, $locale),
			label: $t('home.fact_date', { time: formatTime(EVENT.dateISO, $locale) })
		},
		{
			icon: 'trophy',
			value: $t('common.lakh', { n: PRIZE_TOTAL_LAKH }),
			label: $t('home.fact_prize')
		},
		{ icon: 'ticket', value: $t('home.fact_free_value'), label: $t('home.fact_free') }
	]);
</script>

<Section
	size="wide"
	paddingY={{ base: 'xl', md: '2xl' }}
	border="bottom"
	aria-label={$t('home.facts_label')}
>
	<Grid columns={{ base: 1, sm: 2, lg: 4 }} spacing="lg" reveal="stagger">
		{#each facts as fact (fact.icon)}
			<HStack spacing="sm" align="start">
				<Icon name={fact.icon} size="lg" tone="accent" />
				<VStack spacing="none">
					<Text variant="heading" as="p">{fact.value}</Text>
					<Text variant="callout" tone="muted">{fact.label}</Text>
				</VStack>
			</HStack>
		{/each}
	</Grid>
</Section>
