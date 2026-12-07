<!--
  StepProgress — numbered steps with names. Done steps show a tick, the
  current one is ringed. On phones only the current step's name is shown.
-->
<script lang="ts">
	import Icon from '../content/Icon.svelte';

	let {
		current,
		steps,
		label
	}: {
		/** 1-based */
		current: number;
		steps: readonly string[];
		/** e.g. "Step 2 of 3", announced to screen readers */
		label: string;
	} = $props();
</script>

<nav aria-label={label}>
	<p class="sr-only" aria-live="polite">{label}: {steps[current - 1]}</p>
	<ol class="flex items-center gap-2 sm:gap-3">
		{#each steps as name, i (i)}
			{@const n = i + 1}
			{@const state = n < current ? 'done' : n === current ? 'current' : 'todo'}
			<li
				class="flex items-center gap-2 sm:gap-3 {n < steps.length ? 'flex-1' : ''}"
				aria-current={state === 'current' ? 'step' : undefined}
			>
				<span
					class="flex size-8 shrink-0 items-center justify-center rounded-full text-caption font-bold tabular-nums transition-colors duration-300 {state ===
					'done'
						? 'bg-action text-on-action'
						: state === 'current'
							? 'border-2 border-action text-action'
							: 'border-2 border-line text-text-subtle'}"
				>
					{#if state === 'done'}<Icon name="check" size="sm" />{:else}{n}{/if}
				</span>
				<span
					class="text-callout font-semibold whitespace-nowrap {state === 'current'
						? 'text-text'
						: 'hidden text-text-muted sm:inline'}"
				>
					{name}
				</span>
				{#if n < steps.length}
					<span
						class="h-0.5 min-w-4 flex-1 rounded-full transition-colors duration-300 {n < current
							? 'bg-action'
							: 'bg-line'}"
					></span>
				{/if}
			</li>
		{/each}
	</ol>
</nav>
