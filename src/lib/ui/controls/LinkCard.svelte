<!-- LinkCard — a large, tappable choice that navigates (e.g. a choice between flows). -->
<script lang="ts">
	import Icon from '../content/Icon.svelte';
	import type { IconName } from '../content/icons';

	let {
		href,
		title,
		description,
		icon
	}: { href: string; title: string; description?: string; icon?: IconName } = $props();
</script>

<a
	{href}
	class="group flex min-h-24 items-center gap-4 rounded-surface border-2 border-line bg-surface-raised p-5 transition-colors hover:border-action"
>
	{#if icon}
		<span
			class="flex size-12 shrink-0 items-center justify-center rounded-control bg-surface-sunken text-accent"
		>
			<Icon name={icon} size="lg" />
		</span>
	{/if}
	<span class="flex min-w-0 flex-1 flex-col gap-0.5">
		<span class="font-display text-heading font-bold [font-stretch:90%]">{title}</span>
		{#if description}<span class="text-callout text-text-muted">{description}</span>{/if}
	</span>
	<span
		class="text-text-muted transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
	>
		<Icon name="chevron-right" />
	</span>
</a>
