<script lang="ts">
	import { Section, VStack, ScrollView, Image, Button } from '$lib/ui';
	import SectionHeading from './SectionHeading.svelte';
	import { GALLERY_PREVIEW } from '$lib/content/media';
	import { t } from '$lib/i18n';
</script>

<Section size="wide">
	<VStack spacing="xl">
		<SectionHeading title={$t('home.gallery_title')}>
			{#snippet action()}
				<Button href="/gallery" variant="ghost" iconEnd="chevron-right">{$t('home.gallery_link')}</Button>
			{/snippet}
		</SectionHeading>
		<ScrollView itemWidth="lg" reveal="stagger" aria-label={$t('home.gallery_title')}>
			{#each GALLERY_PREVIEW as src, i (src)}
				<Image {src} alt={$t('gallery.photo_alt', { n: i + 1 })} ratio="3/2" radius="media" />
			{/each}
		</ScrollView>
	</VStack>
</Section>
