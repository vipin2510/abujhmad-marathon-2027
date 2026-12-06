<!--
  BibCard — the registration ID printed like a race bib: laterite red, yellow
  condensed numerals, safety-pin holes. Built to be screenshotted.
-->
<script lang="ts">
	import { Box, VStack, HStack, Text, Illustration } from '$lib/ui';
	import { EVENT } from '$lib/config/event';
	import { t } from '$lib/i18n';

	let { id, label, caption }: { id: string; label: string; caption?: string } = $props();
</script>

<Box background="bib" radius="surface" padding={{ base: 'md', sm: 'lg' }} width="full">
	<VStack spacing="sm" align="center" textAlign="center">
		<HStack justify="between" width="full">
			<Illustration name="pin" size="xs" onStrong />
			<Text variant="caption" tone="onStrong" weight="semibold">{EVENT.name} {EVENT.year}</Text>
			<Illustration name="pin" size="xs" onStrong />
		</HStack>
		<Text variant="numeral" tone="bib" as="p">{id}</Text>
		<Text variant="callout" tone="onStrong" weight="semibold">{label}</Text>
		<HStack justify="between" width="full">
			<Illustration name="pin" size="xs" onStrong />
			{#if caption}<Text variant="caption" tone="onStrong">{caption}</Text>{/if}
			<Illustration name="pin" size="xs" onStrong />
		</HStack>
	</VStack>
</Box>
