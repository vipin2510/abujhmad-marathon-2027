<!--
  ZStack — layers children on top of each other (first child at the back).
  Every child occupies the same grid cell; `align` positions them (9-point).
-->
<script lang="ts">
	import { boxClasses, splitBox, type BoxProps } from './box';

	type ZAlign =
		| 'stretch'
		| 'topLeading'
		| 'top'
		| 'topTrailing'
		| 'leading'
		| 'center'
		| 'trailing'
		| 'bottomLeading'
		| 'bottom'
		| 'bottomTrailing';

	let {
		ref = $bindable(null),
		align = 'stretch',
		...props
	}: BoxProps & { align?: ZAlign } = $props();

	const PLACE: Record<ZAlign, string> = {
		stretch: 'place-items-stretch',
		topLeading: 'place-items-start',
		top: 'items-start justify-items-center',
		topTrailing: 'items-start justify-items-end',
		leading: 'items-center justify-items-start',
		center: 'place-items-center',
		trailing: 'items-center justify-items-end',
		bottomLeading: 'items-end justify-items-start',
		bottom: 'items-end justify-items-center',
		bottomTrailing: 'place-items-end'
	};

	const cls = $derived(
		boxClasses(
			props,
			`relative isolate grid grid-cols-1 grid-rows-1 *:col-start-1 *:row-start-1 *:min-w-0 ${PLACE[align]}`
		)
	);
	const attrs = $derived(splitBox(props));
</script>

<svelte:element this={props.as ?? 'div'} bind:this={ref} class={cls} {...attrs}>
	{@render props.children?.()}
</svelte:element>
