<!-- RaceStory — what the race is, in a few lines, then the highlights film. -->
<script lang="ts">
	import { Section, Grid, VStack, Text, Button, Video } from '$lib/ui';
	import { VIDEO } from '$lib/content/media';
	import { t } from '$lib/i18n';
</script>

<Section size="wide">
	<VStack spacing={{ base: 'xl', md: '2xl' }}>
		<Grid columns={{ base: 1, md: 2 }} spacing={{ base: 'md', md: '3xl' }} align="end">
			<VStack spacing="xs" align="start">
				<Text variant="label" tone="accent">{$t('home.eyebrow_story')}</Text>
				<Text variant="title">{$t('home.about_title')}</Text>
			</VStack>
			<VStack spacing="md" align="start">
				<Text tone="muted" measure>{$t('home.about_body')}</Text>
				<Button href="/about" variant="secondary">{$t('home.hero_secondary')}</Button>
			</VStack>
		</Grid>
		<Video src={VIDEO.src} poster={VIDEO.poster} label={$t('home.video_label')} controls={false} />
	</VStack>
</Section>
