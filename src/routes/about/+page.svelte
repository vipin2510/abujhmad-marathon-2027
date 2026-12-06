<script lang="ts">
	import { Head, Section, VStack, Grid, Image, Text, Button } from '$lib/ui';
	import PageHeader from '$lib/patterns/PageHeader.svelte';
	import { ABOUT_PAGE_IMAGE } from '$lib/content/media';
	import { EVENT } from '$lib/config/event';
	import { formatDate } from '$lib/format';
	import { t, locale } from '$lib/i18n';
</script>

<Head title={$t('nav.about')} description={$t('about.lead')} />
<PageHeader title={$t('nav.about')} lead={$t('about.lead')} />

<Section size="wide">
	<VStack spacing="2xl">
		<Image src={ABOUT_PAGE_IMAGE} alt={$t('about.photo_alt')} ratio="21/9" radius="media" />
		<Grid columns={{ base: 1, md: 3 }} spacing="xl">
			<VStack spacing="xs">
				<Text variant="heading" as="h2">{$t('about.when_title')}</Text>
				<Text tone="muted">{formatDate(EVENT.dateISO, $locale)}</Text>
				<Text tone="muted">{$t('event.start_point')}, {$t('event.venue')}</Text>
			</VStack>
			<VStack spacing="xs">
				<Text variant="heading" as="h2">{$t('about.categories_title')}</Text>
				<Text tone="muted">{$t('about.categories_body')}</Text>
			</VStack>
			<VStack spacing="xs">
				<Text variant="heading" as="h2">{$t('about.who_title')}</Text>
				<Text tone="muted">{$t('about.who_body')}</Text>
			</VStack>
		</Grid>
		<VStack spacing="md" align="start">
			<Text measure>{$t('home.about_body')}</Text>
			<Button href="/register" size="lg">{$t('home.cta')}</Button>
		</VStack>
	</VStack>
</Section>
