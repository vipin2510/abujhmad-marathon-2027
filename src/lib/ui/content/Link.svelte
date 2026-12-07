<!-- Link — inline text link. For a link that looks like a button use <Button href>. -->
<script lang="ts">
	import type { Snippet } from 'svelte';
	import { tv } from '../utils/tv';

	const link = tv({
		base: 'rounded-sm underline-offset-4 transition-colors',
		variants: {
			tone: {
				accent: 'text-accent hover:underline',
				default: 'text-text hover:text-accent',
				muted: 'text-text-muted hover:text-text',
				onStrong: 'text-text-on-strong underline hover:opacity-80'
			},
			current: {
				true: 'font-semibold text-text underline decoration-action decoration-2 underline-offset-[0.4em]'
			},
			block: { true: 'flex min-h-11 items-center' },
			pad: { true: 'rounded-control px-3 hover:bg-surface-sunken' }
		}
	});

	let {
		href,
		tone = 'accent',
		current = false,
		block = false,
		pad = false,
		external = false,
		onclick,
		children
	}: {
		href: string;
		tone?: 'accent' | 'default' | 'muted' | 'onStrong';
		current?: boolean;
		block?: boolean;
		pad?: boolean;
		external?: boolean;
		onclick?: () => void;
		children: Snippet;
	} = $props();
</script>

<a
	{href}
	class={link({ tone, current, block, pad })}
	aria-current={current ? 'page' : undefined}
	target={external ? '_blank' : undefined}
	rel={external ? 'noreferrer' : undefined}
	{onclick}
>
	{@render children()}
</a>
