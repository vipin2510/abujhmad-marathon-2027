<script lang="ts">
	import { Head, Section } from '$lib/ui';
	import PageHeader from '$lib/patterns/PageHeader.svelte';
	import GalleryGrid from '$lib/patterns/GalleryGrid.svelte';
	import { t } from '$lib/i18n';
</script>

<Head title={$t('nav.gallery')} description={$t('gallery.lead')} />
<PageHeader title={$t('nav.gallery')} lead={$t('gallery.lead')} />

<Section size="wide">
	<GalleryGrid />
</Section>
