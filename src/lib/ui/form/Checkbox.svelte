<!-- Checkbox — by default the whole row toggles; boxOnly limits the tap target
	 to just the box (the label text is not clickable). -->
<script lang="ts">
	import type { Snippet } from 'svelte';
	import Icon from '../content/Icon.svelte';

	let {
		checked = $bindable(false),
		hint,
		error,
		boxOnly = false,
		children
	}: {
		checked?: boolean;
		hint?: string;
		error?: string;
		boxOnly?: boolean;
		children: Snippet;
	} = $props();

	const invalid = $derived(!!error);
	const id = $props.id();
</script>

{#snippet box()}
	<input {id} type="checkbox" class="peer sr-only" bind:checked aria-invalid={invalid || undefined} />
	<span
		class="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-md border-2 transition-colors peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-focus {checked
			? 'border-action bg-action text-on-action'
			: invalid
				? 'border-danger'
				: 'border-line-strong group-hover:border-text-muted'}"
		aria-hidden="true"
	>
		{#if checked}<Icon name="check" size="sm" />{/if}
	</span>
{/snippet}

{#snippet text()}
	<span class="flex flex-col gap-0.5">
		<span class="text-body leading-snug text-text">{@render children()}</span>
		{#if error}
			<span class="flex items-center gap-1.5 text-caption text-danger">
				<Icon name="alert" size="sm" />{error}
			</span>
		{:else if hint}
			<span class="text-caption text-text-muted">{hint}</span>
		{/if}
	</span>
{/snippet}

{#if boxOnly}
	<div class="flex min-h-11 items-start gap-3 py-1">
		<label for={id} class="group inline-flex shrink-0 cursor-pointer">{@render box()}</label>
		{@render text()}
	</div>
{:else}
	<label for={id} class="group flex min-h-11 cursor-pointer items-start gap-3 py-1">
		{@render box()}
		{@render text()}
	</label>
{/if}
