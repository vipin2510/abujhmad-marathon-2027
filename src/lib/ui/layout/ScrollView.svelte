<!-- ScrollView — horizontal, snapping row (gallery strips). -->
<script lang="ts">
	import { boxClasses, splitBox, type BoxProps } from './box';
	import { responsive, space, type Responsive, type Space } from '../tokens/scale';

	let {
		spacing = 'sm',
		itemWidth = 'md',
		...props
	}: BoxProps & { spacing?: Responsive<Space>; itemWidth?: 'sm' | 'md' | 'lg' } = $props();

	const ITEM = { sm: '*:w-48 sm:*:w-56', md: '*:w-64 sm:*:w-80', lg: '*:w-[85%] sm:*:w-[28rem]' };

	const cls = $derived(
		boxClasses(
			props,
			`flex overflow-x-auto snap-x snap-mandatory overscroll-x-contain scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden *:shrink-0 *:snap-start ${ITEM[itemWidth]} ${responsive(spacing, space('gap'))}`
		)
	);
	const attrs = $derived(splitBox(props));
</script>

<svelte:element this={props.as ?? 'div'} class={cls} role="region" tabindex="0" {...attrs}>
	{@render props.children?.()}
</svelte:element>
