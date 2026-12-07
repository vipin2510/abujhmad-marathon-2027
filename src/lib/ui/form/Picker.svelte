<!-- Picker — labelled native select (best on low-end phones). -->
<script lang="ts">
	import Field from './Field.svelte';
	import Icon from '../content/Icon.svelte';
	import { controlClass, controlBorder } from './field';
	import { cn } from '../utils/tv';

	let {
		label,
		hint,
		error,
		optional = false,
		value = $bindable(''),
		options,
		placeholder = '—',
		disabled = false
	}: {
		label: string;
		hint?: string;
		error?: string;
		optional?: boolean;
		value?: string;
		options: readonly { value: string; label: string }[];
		placeholder?: string;
		disabled?: boolean;
	} = $props();
</script>

<Field {label} {hint} {error} {optional}>
	{#snippet control({ id, describedBy, invalid })}
		<div class="relative">
			<select
				{id}
				{disabled}
				bind:value
				aria-invalid={invalid || undefined}
				aria-describedby={describedBy}
				class={cn(controlClass, controlBorder(invalid), 'appearance-none pr-11')}
			>
				<option value="">{placeholder}</option>
				{#each options as o (o.value)}<option value={o.value}>{o.label}</option>{/each}
			</select>
			<span
				class="pointer-events-none absolute inset-y-0 right-3 flex items-center text-text-muted"
			>
				<Icon name="chevron-down" />
			</span>
		</div>
	{/snippet}
</Field>
