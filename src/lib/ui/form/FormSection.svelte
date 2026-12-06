<!--
  FormSection — a titled card that groups related fields (a <fieldset>).
-->
<script lang="ts">
	import type { Snippet } from 'svelte';
	import Icon from '../content/Icon.svelte';
	import type { IconName } from '../content/icons';

	let {
		title,
		description,
		icon,
		children
	}: { title?: string; description?: string; icon?: IconName; children: Snippet } = $props();
</script>

<fieldset class="min-w-0 rounded-surface border border-line bg-surface-raised p-5 sm:p-6">
	{#if title}
		<legend class="float-left mb-5 w-full">
			<span class="flex items-start gap-3">
				{#if icon}
					<span class="flex size-10 shrink-0 items-center justify-center rounded-control bg-secondary-soft text-accent">
						<Icon name={icon} />
					</span>
				{/if}
				<span class="flex flex-col gap-0.5">
					<span class="font-display text-heading font-bold [font-stretch:90%]">{title}</span>
					{#if description}<span class="text-callout text-text-muted">{description}</span>{/if}
				</span>
			</span>
		</legend>
	{/if}
	<div class="clear-both flex flex-col gap-5">{@render children()}</div>
</fieldset>
