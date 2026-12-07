<!--
  Hero — the real race-day photo, a left-aligned headline, and the tribal
  frieze stepping in along the bottom edge (the site's one orchestrated moment).
-->
<script lang="ts">
	import {
		ZStack,
		Box,
		VStack,
		HStack,
		Stack,
		Container,
		Image,
		Text,
		Button,
		Icon,
		FigureBand
	} from '$lib/ui';
	import { HERO_IMAGE } from '$lib/content/media';
	import { EVENT } from '$lib/config/event';
	import { formatDate } from '$lib/format';
	import { t, locale } from '$lib/i18n';
</script>

<ZStack as="section" height="hero" background="scrim" clip aria-label={$t('home.tagline')}>
	<Image src={HERO_IMAGE} alt={$t('home.hero_alt')} backdrop parallax priority focus="top" />
	<Box background="media-fade" height="full" />
	<VStack justify="end" spacing="none">
		<Container size="wide" paddingBottom={{ base: 'lg', md: '2xl' }}>
			<VStack spacing="lg" align="start">
				<VStack spacing="sm" align="start">
					<Text variant="callout" tone="onMedia" weight="semibold">
						{$t('event.edition')}, {formatDate(EVENT.dateISO, $locale)}
					</Text>
					<Text variant="display" tone="onMedia">{$t('home.tagline')}</Text>
					<Text tone="onMedia">{$t('event.start_point')}, {$t('event.venue')}</Text>
				</VStack>
				<Stack
					axis={{ base: 'v', sm: 'h' }}
					spacing="sm"
					align={{ base: 'stretch', sm: 'center' }}
					width="full"
				>
					<Button href="/register" size="lg">{$t('home.cta')}</Button>
					<Button href="/about" size="lg" variant="onMedia">{$t('home.hero_secondary')}</Button>
				</Stack>
				<HStack spacing="xs">
					<Icon name="success" size="sm" tone="success" />
					<Text variant="callout" tone="onMedia">{$t('home.hero_free')}</Text>
				</HStack>
			</VStack>
		</Container>
		<FigureBand animate onMedia height="lg" />
	</VStack>
</ZStack>
