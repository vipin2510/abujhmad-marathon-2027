<script lang="ts">
	import { Section, Grid, VStack, Text, Button, Image } from '$lib/ui';
	import { ABOUT_IMAGE } from '$lib/content/media';
	import { t } from '$lib/i18n';
</script>

<Section size="wide">
	<Grid columns={{ base: 1, md: 2 }} spacing={{ base: 'xl', md: '3xl' }} align="center">
		<VStack spacing="md" align="start">
			<Text variant="title">{$t('home.about_title')}</Text>
			<Text tone="muted" measure>{$t('home.about_body')}</Text>
			<Button href="/about" variant="secondary">{$t('home.hero_secondary')}</Button>
		</VStack>
		<Image src={ABOUT_IMAGE} alt={$t('about.photo_alt')} ratio="4/3" radius="media" />
	</Grid>
</Section>
