<!-- Divider — a hairline between content. -->
<script lang="ts">
	let {
		orientation = 'horizontal',
		tone = 'default'
	}: { orientation?: 'horizontal' | 'vertical'; tone?: 'default' | 'strong' | 'onStrong' } =
		$props();

	const TONE = {
		default: 'border-line',
		strong: 'border-line-strong',
		onStrong: 'border-text-on-strong/25'
	};
</script>

{#if orientation === 'horizontal'}
	<hr class="w-full border-0 border-t {TONE[tone]}" />
{:else}
	<div
		class="self-stretch border-l {TONE[tone]}"
		role="separator"
		aria-orientation="vertical"
	></div>
{/if}
