<!-- Grid — responsive columns: `columns={{ base: 1, sm: 2, lg: 4 }}`. -->
<script lang="ts">
	import { boxClasses, splitBox, type BoxProps } from './box';
	import { responsive, space, type Responsive, type Space } from '../tokens/scale';

	let {
		ref = $bindable(null),
		columns = 1,
		spacing = 'md',
		rowSpacing,
		align = 'stretch',
		...props
	}: BoxProps & {
		columns?: Responsive<1 | 2 | 3 | 4 | 5 | 6>;
		spacing?: Responsive<Space>;
		rowSpacing?: Responsive<Space>;
		align?: 'start' | 'center' | 'end' | 'stretch';
	} = $props();

	const cls = $derived(
		boxClasses(
			props,
			[
				'grid',
				responsive(columns, (c) => `grid-cols-${c}`),
				rowSpacing
					? `${responsive(spacing, space('gap-x'))} ${responsive(rowSpacing, space('gap-y'))}`
					: responsive(spacing, space('gap')),
				`items-${align}`
			].join(' ')
		)
	);
	const attrs = $derived(splitBox(props));
</script>

<svelte:element this={props.as ?? 'div'} bind:this={ref} class={cls} {...attrs}>
	{@render props.children?.()}
</svelte:element>
