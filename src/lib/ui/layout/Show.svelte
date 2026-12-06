<!--
  Show — responsive visibility without touching layout (`display: contents`).
  <Show above="md">…</Show> renders only from md up; <Show below="md"> only under md.
-->
<script lang="ts">
	import type { Snippet } from 'svelte';

	type Bp = 'sm' | 'md' | 'lg';
	let { above, below, children }: { above?: Bp; below?: Bp; children: Snippet } = $props();

	const ABOVE: Record<Bp, string> = {
		sm: 'hidden sm:contents',
		md: 'hidden md:contents',
		lg: 'hidden lg:contents'
	};
	const BELOW: Record<Bp, string> = {
		sm: 'contents sm:hidden',
		md: 'contents md:hidden',
		lg: 'contents lg:hidden'
	};
	const cls = $derived(above ? ABOVE[above] : below ? BELOW[below] : 'contents');
</script>

<div class={cls}>{@render children()}</div>
