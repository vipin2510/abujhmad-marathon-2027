<!--
  Box — the base view. Every other layout view renders through it.
  Picks the semantic tag with `as`, styling only via modifier props.
-->
<script lang="ts">
	import { boxClasses, splitBox, type BoxProps } from './box';

	let { ref = $bindable(null), ...props }: BoxProps = $props();

	const cls = $derived(boxClasses(props));
	const attrs = $derived(splitBox(props));
	const tag = $derived(props.as ?? (props.href ? 'a' : 'div'));
</script>

<svelte:element this={tag} bind:this={ref} class={cls || undefined} {...attrs}>
	{@render props.children?.()}
</svelte:element>
