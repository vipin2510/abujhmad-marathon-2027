<!--
  FigureBand — a painted-wall border of tribal figures that fills its width.
  `animate` plays the one orchestrated entrance (figures step in, then stay still).
-->
<script lang="ts">
	import FigurePath from './FigurePath.svelte';
	import { FIGURES, FRIEZE, type FigureName } from './figures';

	let {
		sequence = FRIEZE,
		height = 'md',
		animate = false,
		ground = true,
		onMedia = false
	}: {
		sequence?: FigureName[];
		height?: 'sm' | 'md' | 'lg';
		animate?: boolean;
		ground?: boolean;
		onMedia?: boolean;
	} = $props();

	const H = { sm: 'h-12', md: 'h-16 sm:h-20', lg: 'h-20 sm:h-28' };
	const GAP = 6;
	const REPEAT = 5; // enough figures to cover ultra-wide screens

	const placed = $derived.by(() => {
		const out: { name: FigureName; x: number }[] = [];
		let x = 0;
		for (let r = 0; r < REPEAT; r++) {
			for (const name of sequence) {
				out.push({ name, x });
				x += FIGURES[name].w + GAP;
			}
		}
		return { items: out, width: x };
	});
</script>

<svg
	viewBox="0 0 {placed.width} 100"
	preserveAspectRatio="xMidYMax slice"
	class="block w-full max-w-full min-w-0 {H[height]} {onMedia ? 'figure-on-media' : ''}"
	aria-hidden="true"
>
	{#each placed.items as item, i (i)}
		<g transform="translate({item.x} 2)">
			<g class={animate ? 'figure-enter' : ''} style="--i: {i % 40}">
				<FigurePath figure={FIGURES[item.name]} />
			</g>
		</g>
	{/each}
	{#if ground}
		<rect x="0" y="97" width={placed.width} height="3" class="fill-(--figure)" />
	{/if}
</svg>
