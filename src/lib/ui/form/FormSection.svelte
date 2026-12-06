<!--
  FormSection — groups related fields under a heading. Open layout: sections
  are separated by a hairline and whitespace, not boxed. Without a title it's
  just a spaced group.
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

{#if title}
	<fieldset class="min-w-0 border-t border-line pt-8">
		<legend class="float-left mb-6 w-full">
			<span class="flex flex-col gap-1">
				<span class="flex items-center gap-2.5">
					{#if icon}<span class="text-accent"><Icon name={icon} size="sm" /></span>{/if}
					<span class="font-display text-heading font-bold [font-stretch:90%]">{title}</span>
				</span>
				{#if description}<span class="text-callout text-text-muted">{description}</span>{/if}
			</span>
		</legend>
		<div class="clear-both flex flex-col gap-5">{@render children()}</div>
	</fieldset>
{:else}
	<div class="flex min-w-0 flex-col gap-5">{@render children()}</div>
{/if}
