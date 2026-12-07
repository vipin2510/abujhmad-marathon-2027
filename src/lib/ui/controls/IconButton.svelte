<!-- IconButton — icon-only action; `label` is required for screen readers. 44px target. -->
<script lang="ts">
	import { tv } from '../utils/tv';
	import Icon from '../content/Icon.svelte';
	import type { IconName } from '../content/icons';

	const iconButton = tv({
		base: 'inline-flex size-11 shrink-0 items-center justify-center rounded-control transition-colors',
		variants: {
			variant: {
				plain: 'text-text hover:bg-surface-sunken',
				outline: 'border border-line text-text hover:border-line-strong',
				onMedia: 'text-white hover:bg-white/10'
			}
		}
	});

	let {
		icon,
		label,
		variant = 'plain',
		href,
		expanded,
		onclick
	}: {
		icon: IconName;
		label: string;
		variant?: 'plain' | 'outline' | 'onMedia';
		href?: string;
		expanded?: boolean;
		onclick?: () => void;
	} = $props();
</script>

{#if href}
	<a {href} class={iconButton({ variant })} aria-label={label} title={label}>
		<Icon name={icon} />
	</a>
{:else}
	<button
		type="button"
		class={iconButton({ variant })}
		aria-label={label}
		title={label}
		aria-expanded={expanded}
		{onclick}
	>
		<Icon name={icon} />
	</button>
{/if}
