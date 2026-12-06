<!-- GridItem — a cell that spans several columns/rows. -->
<script lang="ts">
	import { boxClasses, splitBox, type BoxProps } from './box';
	import { responsive, type Responsive } from '../tokens/scale';

	type Span = 1 | 2 | 3 | 4 | 'full';
	let {
		span,
		rowSpan,
		...props
	}: BoxProps & { span?: Responsive<Span>; rowSpan?: Responsive<Span> } = $props();

	const cls = $derived(
		boxClasses(
			props,
			`${responsive(span, (s) => `col-span-${s}`)} ${responsive(rowSpan, (s) => `row-span-${s}`)}`
		)
	);
	const attrs = $derived(splitBox(props));
</script>

<svelte:element this={props.as ?? 'div'} class={cls} {...attrs}>
	{@render props.children?.()}
</svelte:element>
