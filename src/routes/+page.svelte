<script lang="ts">
	import { Head } from '$lib/ui';
	import { HOME_SECTIONS } from '$lib/content/home';
	import { t } from '$lib/i18n';
</script>

<Head description={$t('footer.about')} />

{#each HOME_SECTIONS as Section, i (i)}
	<Section />
{/each}
