<!-- TShirtShowcase — the official 2027 T-shirt, as an interactive 3D model. -->
<script lang="ts">
	import { Section, Grid, VStack, Text, Button } from '$lib/ui';
	import { PRICING } from '$lib/config/event';
	import { formatRupees } from '$lib/format';
	import { t } from '$lib/i18n';
	import TShirt3D from '$lib/patterns/TShirt3D.svelte';
</script>

<Section size="wide">
	<Grid columns={{ base: 1, md: 2 }} spacing={{ base: 'xl', md: '3xl' }} align="center">
		<VStack spacing="md" align="start">
			<Text variant="label" tone="accent">{$t('home.tshirt_eyebrow')}</Text>
			<Text variant="title">{$t('home.tshirt_title')}</Text>
			<Text tone="muted" measure>
				{$t('home.tshirt_body', { fee: formatRupees(PRICING.tshirtFee) })}
			</Text>
			<Button href="/register" variant="primary">{$t('home.tshirt_cta')}</Button>
		</VStack>
		<TShirt3D />
	</Grid>
</Section>
