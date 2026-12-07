<!--
  LegacySection — "Past editions" on the home page: the last two race days as
  large drifting photo rows, ending in a link to the full editions page.
-->
<script lang="ts">
	import {
		Section,
		Container,
		VStack,
		HStack,
		Stack,
		Marquee,
		Image,
		Text,
		Badge,
		Button
	} from '$lib/ui';
	import SectionHeading from './SectionHeading.svelte';
	import { PAST_ROWS, photoSrc } from '$lib/content/editions';
	import { formatDate, rankLabel } from '$lib/format';
	import { t, locale } from '$lib/i18n';
</script>

<Section bleed tone="sunken">
	<VStack spacing={{ base: '2xl', md: '3xl' }}>
		<Container size="wide" reveal>
			<SectionHeading
				eyebrow={$t('home.eyebrow_past')}
				title={$t('home.legacy_title')}
				lead={$t('home.legacy_lead')}
			/>
		</Container>
		{#each PAST_ROWS as row, i (row.year)}
			<VStack spacing="lg" reveal>
				<Container size="wide">
					<HStack spacing="md" align="end" wrap>
						<Text variant="display" as="h3">{row.year}</Text>
						<VStack spacing="2xs" align="start">
							<Badge tone="accent">
								{$t('ed.edition', { n: rankLabel(row.edition, $locale) })}
							</Badge>
							<Text variant="label" tone="muted">{formatDate(row.dateISO, $locale)}</Text>
						</VStack>
					</HStack>
				</Container>
				<Marquee
					label={`${row.year}`}
					itemWidth="xl"
					duration={row.photos.length * 7}
					reverse={i % 2 === 1}
				>
					{#each row.photos as photo, j (j)}
						<Image
							src={photoSrc(photo, 'sm')}
							alt={photo.alt[$locale]}
							ratio="3/2"
							radius="media"
						/>
					{/each}
				</Marquee>
			</VStack>
		{/each}
		<Container size="wide">
			<Stack axis={{ base: 'v', sm: 'h' }} justify="center" align="center" spacing="sm">
				<Button href="/editions" size="lg" iconEnd="chevron-right">{$t('home.legacy_link')}</Button>
				<Button href="/gallery" size="lg" variant="ghost">{$t('home.legacy_gallery')}</Button>
			</Stack>
		</Container>
	</VStack>
</Section>
