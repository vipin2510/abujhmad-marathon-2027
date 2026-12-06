<!--
  Stack — adaptive stack. `axis={{ base: 'v', md: 'h' }}` = vertical on phones,
  horizontal from md up (SwiftUI's ViewThatFits idea).
-->
<script lang="ts">
	import { boxClasses, splitBox } from './box';
	import { stackClasses, STACK_KEYS, type StackProps } from './stack';

	let { ref = $bindable(null), ...props }: StackProps = $props();

	const cls = $derived(boxClasses(props, stackClasses(props, { axis: 'v', align: 'stretch' })));
	const attrs = $derived(splitBox(props, STACK_KEYS));
</script>

<svelte:element this={props.as ?? 'div'} bind:this={ref} class={cls} {...attrs}>
	{@render props.children?.()}
</svelte:element>
