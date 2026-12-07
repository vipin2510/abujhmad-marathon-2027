<!-- EditionTimeline — every edition since 2019, one hairline-topped column each. -->
<script lang="ts">
	import { Grid, VStack, HStack, Text, Badge } from '$lib/ui';
	import { MILESTONES } from '$lib/content/editions';
	import { EVENT } from '$lib/config/event';
	import { formatDate, rankLabel } from '$lib/format';
	import { t, locale } from '$lib/i18n';
</script>

<Grid
	as="ol"
	columns={{ base: 1, sm: 2, lg: 3 }}
	spacing={{ base: 'lg', md: 'xl' }}
	reveal="stagger"
>
	{#each MILESTONES as m (m.year)}
		<VStack as="li" spacing="xs" paddingTop="md" border="top">
			<HStack spacing="sm" align="center">
				<Text variant="numeral" as="p" tone={'upcoming' in m ? 'accent' : 'default'}>{m.year}</Text>
				{#if 'upcoming' in m}<Badge tone="accent">{$t('ed.upcoming')}</Badge>{/if}
			</HStack>
			<Text variant="label" tone="muted">
				{$t('ed.edition', { n: rankLabel(m.edition, $locale) })}
			</Text>
			<Text variant="callout" measure>
				{$t(`ed.m${m.year}`, { date: formatDate(EVENT.dateISO, $locale) })}
			</Text>
		</VStack>
	{/each}
</Grid>
