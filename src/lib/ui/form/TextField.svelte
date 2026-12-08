<!-- TextField — labelled text input (text, tel, email, date, numeric). -->
<script lang="ts">
	import type { HTMLInputAttributes } from 'svelte/elements';
	import Field from './Field.svelte';
	import { controlClass, controlBorder } from './field';
	import { cn } from '../utils/tv';

	let {
		label,
		hint,
		error,
		optional = false,
		value = $bindable(''),
		type = 'text',
		inputmode,
		autocomplete,
		maxlength,
		placeholder,
		disabled = false,
		required = false,
		prefix,
		min,
		max,
		onblur,
		oninput
	}: {
		label: string;
		hint?: string;
		error?: string;
		optional?: boolean;
		value?: string;
		type?: 'text' | 'tel' | 'email' | 'date';
		inputmode?: HTMLInputAttributes['inputmode'];
		autocomplete?: HTMLInputAttributes['autocomplete'];
		maxlength?: number;
		placeholder?: string;
		disabled?: boolean;
		required?: boolean;
		/** Fixed text shown inside the field before the value, e.g. "+91". */
		prefix?: string;
		/** For date inputs — bounds the selectable range. */
		min?: string;
		max?: string;
		onblur?: () => void;
		oninput?: HTMLInputAttributes['oninput'];
	} = $props();
</script>

<Field {label} {hint} {error} {optional}>
	{#snippet control({ id, describedBy, invalid })}
		<div class="relative">
			{#if prefix}
				<span
					class="pointer-events-none absolute inset-y-0 left-4 flex items-center text-body text-text-muted"
					aria-hidden="true"
				>
					{prefix}
				</span>
			{/if}
			<input
				{id}
				{type}
				{inputmode}
				{autocomplete}
				{maxlength}
				{placeholder}
				{disabled}
				{required}
				{min}
				{max}
				bind:value
				{onblur}
				{oninput}
				aria-invalid={invalid || undefined}
				aria-describedby={describedBy}
				class={cn(controlClass, controlBorder(invalid), prefix && 'pl-14')}
			/>
		</div>
	{/snippet}
</Field>
