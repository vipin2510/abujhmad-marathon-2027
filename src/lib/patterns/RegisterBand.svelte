<!-- RegisterBand — closing call to action on the laterite-red surface. -->
<script lang="ts">
	import { Section, Stack, HStack, VStack, Text, Button, Illustration, Show } from '$lib/ui';
	import { EVENT } from '$lib/config/event';
	import { formatDate } from '$lib/format';
	import { t, locale } from '$lib/i18n';
</script>

<Section tone="strong" size="wide">
	<Stack
		axis={{ base: 'v', md: 'h' }}
		spacing="xl"
		justify="between"
		align={{ base: 'start', md: 'center' }}
	>
		<HStack spacing="lg" align="center">
			<Show above="sm"><Illustration name="drummer" size="lg" onStrong /></Show>
			<VStack spacing="sm">
				<Text variant="title" tone="onStrong">{$t('home.band_title')}</Text>
				<Text tone="onStrong" measure>
					{$t('home.band_body', {
						date: formatDate(EVENT.dateISO, $locale),
						place: $t('event.start_point')
					})}
				</Text>
			</VStack>
		</HStack>
		<Button href="/register" size="lg" variant="contrast">{$t('home.cta')}</Button>
	</Stack>
</Section>
