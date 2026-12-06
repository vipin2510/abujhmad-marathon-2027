<!-- StepProgress — segmented progress for a multi-step form. -->
<script lang="ts">
	let { current, total, label }: { current: number; total: number; label: string } = $props();
</script>

<div class="flex flex-col gap-2">
	<p class="text-caption font-semibold text-text-muted" aria-live="polite">{label}</p>
	<div
		class="flex gap-1.5"
		role="progressbar"
		aria-valuemin={1}
		aria-valuemax={total}
		aria-valuenow={current}
		aria-label={label}
	>
		{#each { length: total }, i (i)}
			<span
				class="h-1.5 flex-1 rounded-full transition-colors duration-300 {i < current
					? 'bg-action'
					: 'bg-line'}"
			></span>
		{/each}
	</div>
</div>
