<!--
  RaceCategories — the five 2027 races beside the official category-reveal reel,
  closing with the total prize money, race day and a register button.
-->
<script lang="ts">
	import {
		Section,
		VStack,
		HStack,
		Grid,
		GridItem,
		Box,
		Text,
		Badge,
		Button,
		Video
	} from '$lib/ui';
	import SectionHeading from './SectionHeading.svelte';
	import { RACE_CARDS, EVENT, PRIZE_TOTAL_LAKH } from '$lib/config/event';
	import { RACES_VIDEO } from '$lib/content/media';
	import { formatDate, formatRupees } from '$lib/format';
	import { t, locale } from '$lib/i18n';
</script>

<Section size="wide" tone="sunken">
	<VStack spacing={{ base: 'xl', md: '2xl' }}>
		<SectionHeading eyebrow={$t('race.eyebrow')} title={$t('race.title')} lead={$t('race.lead')} />
		<Grid columns={{ base: 1, lg: 3 }} spacing={{ base: 'xl', lg: '2xl' }} align="start">
			<Video
				src={RACES_VIDEO.src}
				poster={RACES_VIDEO.poster}
				label={$t('race.video_label')}
				ratio="9/16"
				controls={false}
			/>
			<GridItem span={{ base: 1, lg: 2 }}>
				<Grid columns={{ base: 1, sm: 2 }} spacing="md" reveal="stagger">
					{#each RACE_CARDS as race (race.n)}
						<Box background="raised" border radius="surface" padding="lg">
							<VStack spacing="sm">
								<HStack justify="between" align="center" spacing="sm">
									<Text variant="label" tone="accent">{$t(race.kind)}</Text>
									<Text variant="label" tone="subtle" tabular>{race.n}</Text>
								</HStack>
								<HStack spacing="xs" align="baseline">
									<Text variant="numeral" as="p">{race.km}</Text>
									<Text variant="heading" as="p" tone="accent">{$t('common.km_unit')}</Text>
								</HStack>
								<VStack spacing="2xs">
									<Text variant="heading" as="h3">{$t(race.title)}</Text>
									<Text variant="callout" tone="muted">{$t(race.desc)}</Text>
								</VStack>
								<HStack justify="between" align="center" spacing="sm" wrap>
									<HStack spacing="xs">
										{#each race.chips as chip (chip)}<Badge>{$t(chip)}</Badge>{/each}
									</HStack>
									{#if race.prize > 0}
										<Text variant="callout" weight="semibold" tabular>
											{$t('race.prize', { amount: formatRupees(race.prize) })}
										</Text>
									{/if}
								</HStack>
							</VStack>
						</Box>
					{/each}
					<Box background="strong" radius="surface" padding="lg">
						<VStack spacing="md" align="start">
							<VStack spacing="2xs">
								<Text variant="label" tone="onStrong">{$t('race.total')}</Text>
								<Text variant="title" as="p" tone="onStrong">
									{$t('common.lakh', { n: PRIZE_TOTAL_LAKH })}
								</Text>
							</VStack>
							<VStack spacing="2xs">
								<Text variant="label" tone="onStrong">{$t('race.day')}</Text>
								<Text variant="heading" as="p" tone="onStrong">
									{formatDate(EVENT.dateISO, $locale)}
								</Text>
								<Text variant="callout" tone="onStrong">
									{$t('event.start_point')}, {$t('event.venue')}
								</Text>
							</VStack>
							<HStack spacing="sm" wrap>
								<Button href="/register" variant="contrast">{$t('home.cta')}</Button>
								<Button href="/prizes" variant="onMedia">{$t('race.see_prizes')}</Button>
							</HStack>
						</VStack>
					</Box>
				</Grid>
			</GridItem>
		</Grid>
	</VStack>
</Section>
