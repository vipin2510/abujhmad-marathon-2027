<script lang="ts">
	import { Section, VStack, Grid, Box, Image } from '$lib/ui';
	import SectionHeading from './SectionHeading.svelte';
	import { PARTNERS } from '$lib/content/partners';
	import { t } from '$lib/i18n';
</script>

<Section size="wide" tone="sunken">
	<VStack spacing="xl">
		<SectionHeading eyebrow={$t('home.eyebrow_partners')} title={$t('home.partners_title')} />
		<Grid as="ul" columns={{ base: 2, sm: 3, lg: 5 }} spacing="sm" reveal="stagger">
			{#each PARTNERS as p (p.src)}
				<Box as="li" background="plate" border radius="control" padding={{ base: 'md', sm: 'lg' }}>
					<Image src={p.src} alt={p.alt} ratio="3/2" fit="contain" />
				</Box>
			{/each}
		</Grid>
	</VStack>
</Section>
