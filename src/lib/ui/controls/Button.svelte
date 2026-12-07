<!--
  Button — every action on the site. With `href` it renders a link that looks
  like a button. Flat, no glow; one radius for controls.
-->
<script lang="ts">
	import type { Snippet } from 'svelte';
	import { tv } from '../utils/tv';
	import Icon from '../content/Icon.svelte';
	import type { IconName } from '../content/icons';

	const button = tv({
		base: 'inline-flex items-center justify-center gap-2 rounded-control font-semibold whitespace-nowrap transition-[background-color,border-color,color,transform] duration-150 select-none active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 motion-reduce:transition-none motion-reduce:active:scale-100',
		variants: {
			variant: {
				primary: 'bg-action text-on-action hover:bg-action-hover',
				secondary: 'bg-secondary-soft text-accent hover:bg-secondary-soft-hover',
				outline: 'border border-line-strong text-text hover:border-text hover:bg-surface-sunken',
				ghost: 'text-accent hover:bg-surface-sunken',
				contrast: 'bg-paper text-ink hover:bg-white',
				onMedia: 'border border-white/50 text-white hover:bg-white/10'
			},
			size: {
				sm: 'h-10 px-4 text-callout',
				md: 'h-12 px-5 text-body',
				lg: 'h-14 px-7 text-body'
			},
			full: { true: 'w-full' }
		},
		defaultVariants: { variant: 'primary', size: 'md' }
	});

	let {
		variant = 'primary',
		size = 'md',
		full = false,
		href,
		type = 'button',
		disabled = false,
		loading = false,
		icon,
		iconEnd,
		onclick,
		children
	}: {
		variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'contrast' | 'onMedia';
		size?: 'sm' | 'md' | 'lg';
		full?: boolean;
		href?: string;
		type?: 'button' | 'submit';
		disabled?: boolean;
		loading?: boolean;
		icon?: IconName;
		iconEnd?: IconName;
		onclick?: (e: MouseEvent) => void;
		children: Snippet;
	} = $props();

	const cls = $derived(button({ variant, size, full }));
</script>

{#snippet content()}
	{#if loading}
		<Icon name="loader" spin />
	{:else if icon}
		<Icon name={icon} />
	{/if}
	{@render children()}
	{#if iconEnd}<Icon name={iconEnd} />{/if}
{/snippet}

{#if href}
	<a {href} class={cls} {onclick}>{@render content()}</a>
{:else}
	<button {type} class={cls} disabled={disabled || loading} aria-busy={loading} {onclick}>
		{@render content()}
	</button>
{/if}
