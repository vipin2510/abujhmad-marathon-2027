<!-- Container — readable-width frame with the site's side gutters. -->
<script lang="ts">
	import { boxClasses, splitBox, type BoxProps, type ContainerWidth } from './box';
	let { size = 'content', ...props }: Omit<BoxProps, 'width'> & { size?: ContainerWidth } =
		$props();

	const WIDTH: Record<ContainerWidth, string> = {
		narrow: 'max-w-xl',
		prose: 'max-w-3xl',
		content: 'max-w-5xl',
		wide: 'max-w-7xl'
	};

	const cls = $derived(
		boxClasses(
			{ paddingX: { base: 'md', sm: 'lg', lg: 'xl' }, ...props },
			`mx-auto w-full ${WIDTH[size]}`
		)
	);
	const attrs = $derived(splitBox(props));
</script>

<svelte:element this={props.as ?? 'div'} class={cls} {...attrs}>
	{@render props.children?.()}
</svelte:element>
