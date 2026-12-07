<!-- Disclosure — native <details>; works without JS, keyboard-friendly. -->
<script lang="ts">
	import type { Snippet } from 'svelte';
	import Icon from '../content/Icon.svelte';

	let {
		summary,
		open = false,
		children
	}: { summary: string; open?: boolean; children: Snippet } = $props();
</script>

<details class="group border-b border-line" {open}>
	<summary
		class="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-left text-body font-semibold text-text marker:hidden [&::-webkit-details-marker]:hidden"
	>
		{summary}
		<span class="disclosure-chevron text-text-muted"><Icon name="chevron-down" /></span>
	</summary>
	<div class="pb-5 text-body text-text-muted">{@render children()}</div>
</details>
