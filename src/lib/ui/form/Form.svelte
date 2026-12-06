<!-- Form — handles submit (Enter key included) without a page reload. -->
<script lang="ts">
	import type { Snippet } from 'svelte';
	import { responsive, space, type Responsive, type Space } from '../tokens/scale';

	let {
		onsubmit,
		spacing = 'lg',
		label,
		children
	}: {
		onsubmit: () => void;
		spacing?: Responsive<Space>;
		label?: string;
		children: Snippet;
	} = $props();
</script>

<form
	class="flex flex-col {responsive(spacing, space('gap'))}"
	aria-label={label}
	novalidate
	onsubmit={(e) => {
		e.preventDefault();
		onsubmit();
	}}
>
	{@render children()}
</form>
