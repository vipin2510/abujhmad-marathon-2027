<script lang="ts">
	import type { Snippet } from 'svelte';
	import { tv } from '../utils/tv';

	const badge = tv({
		base: 'inline-flex w-fit items-center gap-1.5 rounded-chip px-3 py-1 text-caption font-semibold',
		variants: {
			tone: {
				neutral: 'bg-surface-sunken text-text',
				accent: 'bg-success-soft text-accent',
				strong: 'bg-surface-strong text-text-on-strong',
				onMedia: 'bg-black/45 text-text-on-media backdrop-blur-sm'
			}
		}
	});

	let {
		tone = 'neutral',
		children
	}: { tone?: 'neutral' | 'accent' | 'strong' | 'onMedia'; children: Snippet } = $props();
</script>

<span class={badge({ tone })}>{@render children()}</span>
