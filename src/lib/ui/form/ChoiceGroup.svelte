<!--
  ChoiceGroup — big tappable options (gender, T-shirt size, individual/team).
  A native radio group underneath, so keyboard + screen readers just work.
-->
<script lang="ts">
	import Icon from '../content/Icon.svelte';
	import type { IconName } from '../content/icons';
	import { tv } from '../utils/tv';
	import { responsive, type Responsive } from '../tokens/scale';
	import { t } from '$lib/i18n';

	type Option = { value: string; label: string; description?: string; icon?: IconName };

	let {
		label,
		options,
		value = $bindable(''),
		columns = 2,
		size = 'md',
		optional = false,
		error
	}: {
		label: string;
		options: readonly Option[];
		value?: string;
		columns?: Responsive<1 | 2 | 3 | 4 | 5 | 6>;
		size?: 'sm' | 'md' | 'lg';
		optional?: boolean;
		error?: string;
	} = $props();

	const name = $props.id();

	const option = tv({
		base: 'flex cursor-pointer items-center gap-3 border bg-surface-raised transition-[background-color,border-color,box-shadow] duration-150 peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-focus',
		variants: {
			size: {
				sm: 'h-10 min-w-14 justify-center rounded-chip px-4 text-callout font-semibold',
				md: 'min-h-14 rounded-control px-4 py-3 font-semibold',
				lg: 'min-h-24 flex-col items-start justify-center gap-1 rounded-control px-5 py-4'
			},
			selected: {
				true: 'border-action bg-action-soft ring-1 ring-action',
				false: 'border-line-strong/60 hover:border-text-muted'
			}
		}
	});
</script>

<fieldset class="flex flex-col gap-2">
	<legend class="mb-2 text-callout font-semibold text-text">
		{label}
		{#if optional}<span class="font-normal text-text-subtle"> ({$t('common.optional')})</span>{/if}
	</legend>
	<div class={size === 'sm' ? 'flex flex-wrap gap-2' : `grid gap-3 ${responsive(columns, (c) => `grid-cols-${c}`)}`}>
		{#each options as o (o.value)}
			<label class="relative">
				<input type="radio" {name} value={o.value} bind:group={value} class="peer sr-only" />
				<span class={option({ size, selected: value === o.value })}>
					{#if o.icon}<Icon name={o.icon} size={size === 'lg' ? 'lg' : 'md'} tone="accent" />{/if}
					<span class="flex flex-col">
						<span class={size === 'lg' ? 'text-heading font-bold' : ''}>{o.label}</span>
						{#if o.description}
							<span class="text-callout font-normal text-text-muted">{o.description}</span>
						{/if}
					</span>
					{#if value === o.value && size !== 'sm'}
						<span class="ml-auto text-action {size === 'lg' ? 'absolute top-4 right-4' : ''}">
							<Icon name="success" />
						</span>
					{/if}
				</span>
			</label>
		{/each}
	</div>
	{#if error}
		<p class="flex items-center gap-1.5 text-caption text-danger"><Icon name="alert" size="sm" />{error}</p>
	{/if}
</fieldset>
