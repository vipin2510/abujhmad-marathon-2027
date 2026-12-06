<script lang="ts">
	import { Grid, GridItem, Image } from '$lib/ui';
	import { GALLERY } from '$lib/content/media';
	import { t } from '$lib/i18n';
</script>

<Grid columns={{ base: 2, md: 3 }} spacing="sm">
	{#each GALLERY as src, i (src)}
		<GridItem span={i === 0 ? 2 : 1} rowSpan={i === 0 ? 2 : 1} height="full">
			<Image {src} alt={$t('gallery.photo_alt', { n: i + 1 })} ratio={i === 0 ? 'auto' : 'square'} fill={i === 0} radius="media" />
		</GridItem>
	{/each}
</Grid>
