<!--
  Marquee — a row (or column) that scrolls itself in a seamless loop.
  Pauses on hover/focus; with reduced motion it becomes a plain swipeable strip.
  No visible scrollbar either way. Children are rendered twice for the loop;
  the copy is hidden from screen readers and keyboard.
  axis="y": a fixed-height column; items take the full width.
-->
<script lang="ts">
	import type { Snippet } from 'svelte';

	let {
		label,
		axis = 'x',
		itemWidth = 'lg',
		duration = 60,
		reverse = false,
		children
	}: {
		label: string;
		axis?: 'x' | 'y';
		itemWidth?: 'sm' | 'md' | 'lg' | 'xl';
		/** seconds for one full loop */
		duration?: number;
		/** drift the other way (left-to-right, or downwards) */
		reverse?: boolean;
		children: Snippet;
	} = $props();

	const ITEM = {
		sm: '*:w-48 sm:*:w-56',
		md: '*:w-64 sm:*:w-80',
		lg: '*:w-72 sm:*:w-[28rem]',
		xl: '*:w-80 sm:*:w-[34rem]'
	};
	const group = $derived(
		axis === 'y'
			? 'flex shrink-0 flex-col gap-3 pb-3 *:w-full *:shrink-0'
			: `flex shrink-0 gap-3 pr-3 sm:gap-4 sm:pr-4 *:shrink-0 ${ITEM[itemWidth]}`
	);
</script>

<div
	class={['marquee', axis === 'y' && 'marquee-y h-[24rem] sm:h-[30rem]']}
	role="region"
	aria-label={label}
	tabindex="-1"
>
	<div
		class={[
			'marquee-track flex',
			axis === 'y' ? 'h-max flex-col' : 'w-max',
			reverse && 'marquee-reverse'
		]}
		style="--marquee-duration: {duration}s"
	>
		<div class={group}>{@render children()}</div>
		<div class="marquee-copy {group}" aria-hidden="true" inert>{@render children()}</div>
	</div>
</div>
