<!--
  Field — label + control + hint/error, with ids and aria wired automatically.
  Used internally by TextField and Picker; the control snippet receives ids.
-->
<script lang="ts">
	import type { Snippet } from 'svelte';
	import Icon from '../content/Icon.svelte';
	import { t } from '$lib/i18n';

	let {
		label,
		hint,
		error,
		optional = false,
		control
	}: {
		label: string;
		hint?: string;
		error?: string;
		optional?: boolean;
		control: Snippet<[{ id: string; describedBy: string | undefined; invalid: boolean }]>;
	} = $props();

	const id = $props.id();
	const describedBy = $derived(
		[hint ? `${id}-hint` : '', error ? `${id}-error` : ''].filter(Boolean).join(' ') || undefined
	);
</script>

<div class="flex flex-col gap-1.5">
	<label for={id} class="text-callout font-semibold text-text">
		{label}
		{#if optional}<span class="font-normal text-text-subtle"> ({$t('common.optional')})</span>{/if}
	</label>
	{@render control({ id, describedBy, invalid: !!error })}
	{#if error}
		<p id="{id}-error" class="flex items-center gap-1.5 text-caption text-danger">
			<Icon name="alert" size="sm" />{error}
		</p>
	{:else if hint}
		<p id="{id}-hint" class="text-caption text-text-muted">{hint}</p>
	{/if}
</div>
