<!-- Illustration — a single tribal figure. Decorative by default. -->
<script lang="ts">
	import FigurePath from './FigurePath.svelte';
	import { FIGURES, type FigureName } from './figures';

	let {
		name,
		size = 'md',
		label,
		onStrong = false
	}: {
		name: FigureName;
		size?: 'xs' | 'sm' | 'md' | 'lg';
		label?: string;
		onStrong?: boolean;
	} = $props();

	const H = { xs: 'h-4', sm: 'h-12', md: 'h-20', lg: 'h-32' };
	const fig = $derived(FIGURES[name]);
</script>

<svg
	viewBox="0 0 {fig.w} {fig.h}"
	class="{H[size]} w-auto shrink-0 {onStrong ? 'figure-on-strong' : ''}"
	aria-hidden={label ? undefined : 'true'}
	role={label ? 'img' : undefined}
	aria-label={label}
>
	<FigurePath figure={fig} />
</svg>
