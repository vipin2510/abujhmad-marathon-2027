<!--
  EditionShowcase — one past edition: a big year, then each of its events with
  a short story beside a photo mosaic. `full` shows every photo as an even grid
  (gallery page); otherwise the first five as a mosaic (editions page).
-->
<script lang="ts">
	import {
		Section,
		VStack,
		HStack,
		Grid,
		GridItem,
		Text,
		Badge,
		Icon,
		Button,
		PhotoGallery,
		Divider
	} from '$lib/ui';
	import { toGallery, type Edition } from '$lib/content/editions';
	import { formatDate, rankLabel } from '$lib/format';
	import { t, locale } from '$lib/i18n';

	let { edition, full = false }: { edition: Edition; full?: boolean } = $props();

	const labels = $derived({
		open: $t('gallery.open'),
		close: $t('gallery.close'),
		prev: $t('gallery.prev'),
		next: $t('gallery.next')
	});
</script>

<Section size="wide" id={`y${edition.year}`} border="top">
	<VStack spacing={{ base: 'xl', md: '2xl' }}>
		<HStack spacing="md" align="end">
			<Text variant="display" as="h2">{edition.year}</Text>
			<Badge tone="accent">{$t('ed.edition', { n: rankLabel(edition.edition, $locale) })}</Badge>
		</HStack>
		{#each edition.events as ev, i (ev.key)}
			{#if i > 0}<Divider />{/if}
			{#if full}
				<VStack spacing="lg" id={ev.key}>
					<HStack spacing="sm" align="center">
						<Icon name={ev.icon} tone="accent" />
						<Text variant="heading" as="h3">{$t(`ed.${ev.key}.title`)}</Text>
						<Text variant="callout" tone="muted">{formatDate(ev.dateISO, $locale)}</Text>
					</HStack>
					<PhotoGallery
						photos={toGallery(ev.photos, $locale)}
						label={$t(`ed.${ev.key}.title`)}
						{labels}
					/>
				</VStack>
			{:else}
				<Grid columns={{ base: 1, lg: 3 }} spacing={{ base: 'lg', lg: '2xl' }} id={ev.key}>
					<VStack spacing="sm" align="start">
						<Icon name={ev.icon} size="lg" tone="accent" />
						<Text variant="title" as="h3">{$t(`ed.${ev.key}.title`)}</Text>
						<Text variant="label" tone="muted">{formatDate(ev.dateISO, $locale)}</Text>
						<Text tone="muted" measure>{$t(`ed.${ev.key}.desc`)}</Text>
						{#if ev.photos.length > 5}
							<Button href={`/gallery#${ev.key}`} variant="ghost" iconEnd="chevron-right">
								{$t('ed.photos', { n: ev.photos.length })}
							</Button>
						{/if}
					</VStack>
					<GridItem span={{ base: 1, lg: 2 }}>
						<PhotoGallery
							photos={toGallery(ev.photos.slice(0, 5), $locale)}
							layout="mosaic"
							label={$t(`ed.${ev.key}.title`)}
							{labels}
						/>
					</GridItem>
				</Grid>
			{/if}
		{/each}
	</VStack>
</Section>
