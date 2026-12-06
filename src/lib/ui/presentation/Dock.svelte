<!--
  Dock — a bar pinned to the bottom of the screen that slides away when
  `visible` is false (e.g. while the hero's own button is on screen).
-->
<script lang="ts">
	import type { Snippet } from 'svelte';

	let { visible = true, children }: { visible?: boolean; children: Snippet } = $props();
</script>

<div
	class="sticky bottom-0 z-10 border-t border-line bg-surface px-4 py-3 transition-[translate,opacity] duration-300 ease-(--ease-out-soft) motion-reduce:transition-none {visible
		? ''
		: 'pointer-events-none translate-y-full opacity-0'}"
	inert={!visible}
>
	{@render children()}
</div>
