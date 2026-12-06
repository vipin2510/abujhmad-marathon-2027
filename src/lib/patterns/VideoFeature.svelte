<script lang="ts">
	import { Section, VStack, Video } from '$lib/ui';
	import SectionHeading from './SectionHeading.svelte';
	import { VIDEO } from '$lib/content/media';
	import { t } from '$lib/i18n';
</script>

<Section tone="sunken" size="content">
	<VStack spacing="xl">
		<SectionHeading title={$t('home.watch_title')} lead={$t('home.watch_sub')} />
		<Video src={VIDEO.src} poster={VIDEO.poster} label={$t('home.video_label')} />
	</VStack>
</Section>
