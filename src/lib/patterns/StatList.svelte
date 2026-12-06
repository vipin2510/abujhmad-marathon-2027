<!-- StatList — a few labelled values in a row (route details etc.). -->
<script lang="ts">
	import { Grid, VStack, Text, Icon, type IconName } from '$lib/ui';

	let { items }: { items: { icon: IconName; value: string; label: string }[] } = $props();
</script>

<Grid columns={{ base: 1, sm: 3 }} spacing="md">
	{#each items as item (item.label)}
		<VStack spacing="2xs" padding="md" background="raised" radius="control" border>
			<Icon name={item.icon} tone="accent" />
			<Text variant="heading" as="p">{item.value}</Text>
			<Text variant="caption" tone="muted">{item.label}</Text>
		</VStack>
	{/each}
</Grid>
