<!-- ScheduleTimeline — race-day sequence, so the order is the information. -->
<script lang="ts">
	import { VStack, Grid, GridItem, Text } from '$lib/ui';
	import { SCHEDULE } from '$lib/config/event';
	import { t } from '$lib/i18n';
</script>

<VStack as="ol" spacing="none" border="top">
	{#each SCHEDULE as item (item.key)}
		<Grid
			as="li"
			columns={{ base: 1, sm: 4 }}
			spacing={{ base: '2xs', sm: 'lg' }}
			paddingY="lg"
			border="bottom"
		>
			<Text variant="heading" tone="accent" as="p" tabular>
				{item.dateKey ? $t(item.dateKey) : item.time}
			</Text>
			<GridItem span={{ base: 1, sm: 3 }}>
				<VStack spacing="2xs">
					<Text variant="heading">{$t(`schedule.${item.key}.title`)}</Text>
					<Text tone="muted">{$t(`schedule.${item.key}.desc`)}</Text>
				</VStack>
			</GridItem>
		</Grid>
	{/each}
</VStack>
