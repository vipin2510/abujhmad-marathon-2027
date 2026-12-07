<!--
  Section — one page band. Owns the site's vertical rhythm and wraps its
  content in a Container (unless `bleed`). Content fades up as it scrolls in;
  pass reveal={false} to opt out.
-->
<script lang="ts">
	import Box from './Box.svelte';
	import Container from './Container.svelte';
	import type { BoxProps, Background, ContainerWidth } from './box';

	let {
		tone = 'surface',
		size = 'content',
		bleed = false,
		reveal = true,
		paddingY = { base: '2xl', md: '3xl' },
		children,
		...props
	}: Omit<BoxProps, 'width'> & {
		tone?: Background;
		size?: ContainerWidth;
		bleed?: boolean;
	} = $props();
</script>

<Box as="section" background={tone} {paddingY} {...props}>
	{#if bleed}
		{@render children?.()}
	{:else}
		<Container {size} {reveal}>{@render children?.()}</Container>
	{/if}
</Box>
