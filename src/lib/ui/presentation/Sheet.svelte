<!--
  Sheet — full-height side panel built on <dialog> (focus trap + Escape for free).
  Controlled with `bind:open`.
-->
<script lang="ts">
	import type { Snippet } from 'svelte';
	import IconButton from '../controls/IconButton.svelte';

	let {
		open = $bindable(false),
		label,
		closeLabel = 'Close',
		children
	}: { open?: boolean; label: string; closeLabel?: string; children: Snippet } = $props();

	let dialog: HTMLDialogElement | null = $state(null);

	$effect(() => {
		if (!dialog) return;
		if (open && !dialog.open) dialog.showModal();
		if (!open && dialog.open) dialog.close();
	});
</script>

<dialog
	bind:this={dialog}
	aria-label={label}
	onclose={() => (open = false)}
	onclick={(e) => e.target === dialog && (open = false)}
	class="m-0 ml-auto h-dvh max-h-dvh w-[min(22rem,88vw)] max-w-none bg-surface p-0 text-text backdrop:bg-black/60"
>
	<div class="flex h-full flex-col gap-2 p-4">
		<div class="flex justify-end">
			<IconButton icon="close" label={closeLabel} onclick={() => (open = false)} />
		</div>
		{@render children()}
	</div>
</dialog>
