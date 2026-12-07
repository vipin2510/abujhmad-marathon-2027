<script lang="ts">
	import { Box, VStack, HStack, Text, Icon } from '$lib/ui';
	import { formatRupees, rankLabel } from '$lib/format';
	import { locale } from '$lib/i18n';

	let { title, prizes }: { title: string; prizes: readonly number[] } = $props();
</script>

<Box background="raised" radius="surface" border clip>
	<VStack spacing="none">
		<Box padding="md" border="bottom" background="sunken">
			<Text variant="heading">{title}</Text>
		</Box>
		<VStack as="ol" spacing="none">
			{#each prizes as amount, i (i)}
				<HStack
					as="li"
					justify="between"
					paddingX="md"
					paddingY="sm"
					border={i < prizes.length - 1 ? 'bottom' : false}
				>
					<HStack spacing="xs">
						{#if i < 3}<Icon name="medal" size="sm" tone="accent" />{/if}
						<Text
							variant="callout"
							tone={i < 3 ? 'default' : 'muted'}
							weight={i < 3 ? 'semibold' : undefined}
						>
							{rankLabel(i + 1, $locale)}
						</Text>
					</HStack>
					<Text weight="bold" tabular>{formatRupees(amount)}</Text>
				</HStack>
			{/each}
		</VStack>
	</VStack>
</Box>
