<!--
  Marquee — a row that scrolls itself in a seamless loop (gallery strips).
  Pauses on hover/focus; with reduced motion it becomes a plain swipeable row.
  No visible scrollbar either way. Children are rendered twice for the loop;
  the copy is hidden from screen readers and keyboard.
-->
<script lang="ts">
	import type { Snippet } from 'svelte';

	let {
		label,
		itemWidth = 'lg',
		duration = 60,
		children
	}: {
		label: string;
		itemWidth?: 'sm' | 'md' | 'lg';
		/** seconds for one full loop */
		duration?: number;
		children: Snippet;
	} = $props();

	const ITEM = { sm: '*:w-48 sm:*:w-56', md: '*:w-64 sm:*:w-80', lg: '*:w-72 sm:*:w-[28rem]' };
	const group = $derived(`flex shrink-0 gap-3 pr-3 sm:gap-4 sm:pr-4 *:shrink-0 ${ITEM[itemWidth]}`);
</script>

<div class="marquee" role="region" aria-label={label} tabindex="-1">
	<div class="marquee-track flex w-max" style="--marquee-duration: {duration}s">
		<div class={group}>{@render children()}</div>
		<div class="marquee-copy {group}" aria-hidden="true" inert>{@render children()}</div>
	</div>
</div>
