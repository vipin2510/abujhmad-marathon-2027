<!-- HStack — children left-to-right. Default align: center (vertically). -->
<script lang="ts">
	import { boxClasses, splitBox } from './box';
	import { stackClasses, STACK_KEYS, type StackProps } from './stack';

	let { ref = $bindable(null), ...props }: Omit<StackProps, 'axis'> = $props();

	const cls = $derived(boxClasses(props, stackClasses(props, { axis: 'h', align: 'center' })));
	const attrs = $derived(splitBox(props, STACK_KEYS));
</script>

<svelte:element this={props.as ?? 'div'} bind:this={ref} class={cls} {...attrs}>
	{@render props.children?.()}
</svelte:element>
