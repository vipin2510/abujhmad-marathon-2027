<!--
  MoreThanARace — the events around race day (cultural night, mini marathons,
  village runs): three columns, each a slowly drifting photo reel above its story.
-->
<script lang="ts">
	import { Section, VStack, Grid, Marquee, Image, Text, Button } from '$lib/ui';
	import SectionHeading from './SectionHeading.svelte';
	import { SIDE_EVENTS, photoSrc } from '$lib/content/editions';
	import { formatDate } from '$lib/format';
	import { t, locale } from '$lib/i18n';
</script>

<Section size="wide">
	<VStack spacing={{ base: 'xl', md: '2xl' }}>
		<SectionHeading
			eyebrow={$t('home.eyebrow_weekend')}
			title={$t('home.weekend_title')}
			lead={$t('home.weekend_lead')}
		/>
		<Grid columns={{ base: 1, md: 3 }} spacing={{ base: 'xl', md: 'lg' }} reveal="stagger">
			{#each SIDE_EVENTS as ev, i (ev.key)}
				<VStack spacing="md" align="start">
					<Marquee
						axis="y"
						label={$t(ev.title)}
						duration={ev.photos.length * 5}
						reverse={i % 2 === 1}
					>
						{#each ev.photos as photo, j (j)}
							<Image
								src={photoSrc(photo, 'sm')}
								alt={photo.alt[$locale]}
								ratio="4/3"
								radius="media"
							/>
						{/each}
					</Marquee>
					<VStack spacing="2xs" align="start">
						<Text variant="label" tone="muted">
							{ev.dates.map((d) => formatDate(d, $locale)).join(' · ')}
						</Text>
						<Text variant="heading" as="h3">{$t(ev.title)}</Text>
						<Text variant="callout" tone="muted">{$t(ev.desc)}</Text>
					</VStack>
					<Button href={`/editions#${ev.key}`} variant="ghost" iconEnd="chevron-right">
						{$t('home.side_more')}
					</Button>
				</VStack>
			{/each}
		</Grid>
	</VStack>
</Section>
