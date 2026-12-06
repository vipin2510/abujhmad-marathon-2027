<!-- Alert — inline message. Errors say what happened and how to fix it. -->
<script lang="ts">
	import type { Snippet } from 'svelte';
	import { tv } from '../utils/tv';
	import Icon from '../content/Icon.svelte';

	const alert = tv({
		base: 'flex items-start gap-3 rounded-control px-4 py-3 text-callout',
		variants: {
			tone: {
				info: 'bg-surface-sunken text-text',
				success: 'bg-success-soft text-text',
				danger: 'bg-danger-soft text-text'
			}
		}
	});
	const ICON = { info: 'info', success: 'success', danger: 'alert' } as const;
	const ICON_TONE = { info: 'muted', success: 'success', danger: 'danger' } as const;

	let {
		tone = 'info',
		title,
		children
	}: { tone?: 'info' | 'success' | 'danger'; title?: string; children?: Snippet } = $props();
</script>

<div class={alert({ tone })} role={tone === 'danger' ? 'alert' : 'status'}>
	<span class="mt-0.5"><Icon name={ICON[tone]} tone={ICON_TONE[tone]} /></span>
	<div class="flex flex-col gap-0.5">
		{#if title}<p class="font-semibold">{title}</p>{/if}
		{#if children}<div class="text-text-muted">{@render children()}</div>{/if}
	</div>
</div>
