<!-- GalleryStrip — past-edition photos drifting edge to edge across the page. -->
<script lang="ts">
	import { Section, Container, VStack, Marquee, Image, Button } from '$lib/ui';
	import SectionHeading from './SectionHeading.svelte';
	import { GALLERY_PREVIEW } from '$lib/content/media';
	import { t } from '$lib/i18n';
</script>

<Section bleed>
	<VStack spacing="xl" reveal>
		<Container size="wide">
			<SectionHeading title={$t('home.gallery_title')}>
				{#snippet action()}
					<Button href="/gallery" variant="ghost" iconEnd="chevron-right">{$t('home.gallery_link')}</Button>
				{/snippet}
			</SectionHeading>
		</Container>
		<Marquee label={$t('home.gallery_title')} duration={GALLERY_PREVIEW.length * 8}>
			{#each GALLERY_PREVIEW as src, i (src)}
				<Image {src} alt={$t('gallery.photo_alt', { n: i + 1 })} ratio="3/2" radius="media" />
			{/each}
		</Marquee>
	</VStack>
</Section>
