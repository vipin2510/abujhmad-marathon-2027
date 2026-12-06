<!-- FeeSummary — what the runner pays, line by line. -->
<script lang="ts">
	import { Box, VStack, HStack, Text, Divider } from '$lib/ui';
	import { formatRupees } from '$lib/format';
	import { t } from '$lib/i18n';

	let { lines, total }: { lines: { label: string; amount: number }[]; total: number } = $props();
	const money = (n: number) => (n === 0 ? $t('reg.free') : formatRupees(n));
</script>

<Box background="raised" radius="surface" border padding="md" aria-live="polite">
	<VStack spacing="sm">
		<Text variant="label" tone="muted">{$t('reg.summary_title')}</Text>
		{#each lines as line (line.label)}
			<HStack justify="between">
				<Text variant="callout">{line.label}</Text>
				<Text variant="callout" tabular>{money(line.amount)}</Text>
			</HStack>
		{/each}
		<Divider />
		<HStack justify="between">
			<Text variant="heading" as="p">{$t('reg.total')}</Text>
			<Text variant="heading" as="p" tone="accent" tabular>{money(total)}</Text>
		</HStack>
	</VStack>
</Box>
