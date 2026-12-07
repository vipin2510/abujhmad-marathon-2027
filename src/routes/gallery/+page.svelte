<script lang="ts">
	import { Head } from '$lib/ui';
	import PageHeader from '$lib/patterns/PageHeader.svelte';
	import EditionShowcase from '$lib/patterns/EditionShowcase.svelte';
	import { EDITIONS } from '$lib/content/editions';
	import { t } from '$lib/i18n';
</script>

<Head title={$t('nav.gallery')} description={$t('gallery.lead')} />
<PageHeader title={$t('nav.gallery')} lead={$t('gallery.lead')} />

{#each EDITIONS as edition (edition.year)}
	<EditionShowcase {edition} full />
{/each}
