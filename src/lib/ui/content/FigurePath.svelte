<!-- Internal: renders one figure's parts inside an <svg>. -->
<script lang="ts">
	import type { Figure } from './figures';

	let { figure }: { figure: Figure } = $props();

	const FILL = {
		figure: 'fill-(--figure)',
		detail: 'fill-(--figure-detail)',
		leaf: 'fill-(--figure-leaf)'
	};
	const STROKE = {
		figure: 'stroke-(--figure)',
		detail: 'stroke-(--figure-detail)',
		leaf: 'stroke-(--figure-leaf)'
	};
</script>

{#each figure.parts as part, i (i)}
	{#if part.stroke}
		<path
			d={part.d}
			class="fill-none {STROKE[part.tone]}"
			stroke-width={part.stroke}
			stroke-linecap="round"
			stroke-linejoin="round"
		/>
	{:else}
		<path d={part.d} class={FILL[part.tone]} />
	{/if}
{/each}
