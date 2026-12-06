<script lang="ts">
	import { Section, VStack, Grid, Box, Image, Text } from '$lib/ui';
	import { PARTNERS } from '$lib/content/partners';
	import { t } from '$lib/i18n';
</script>

<Section size="wide" border="top">
	<VStack spacing="lg">
		<Text variant="heading" as="h2">{$t('home.partners_title')}</Text>
		<Grid as="ul" columns={{ base: 2, sm: 3, lg: 5 }} spacing="sm" reveal="stagger">
			{#each PARTNERS as p (p.src)}
				<Box as="li" background="plate" border radius="control" padding={{ base: 'md', sm: 'lg' }}>
					<Image src={p.src} alt={p.alt} ratio="3/2" fit="contain" />
				</Box>
			{/each}
		</Grid>
	</VStack>
</Section>
