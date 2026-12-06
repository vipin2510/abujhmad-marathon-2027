<!-- RoutePlaceholder — shown until the official 2027 route map is published. -->
<script lang="ts">
	import { Box, VStack, Illustration, Text } from '$lib/ui';
	import { t } from '$lib/i18n';
</script>

<Box background="sunken" radius="surface" padding={{ base: 'xl', md: '3xl' }} textAlign="center">
	<VStack spacing="sm" align="center">
		<Illustration name="runner" size="lg" />
		<Text variant="heading" as="h2">{$t('route.map_title')}</Text>
		<Text tone="muted" measure>{$t('route.map_body')}</Text>
	</VStack>
</Box>
