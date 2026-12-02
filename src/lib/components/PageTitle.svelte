<script lang="ts">
	let { title, subtitle = '' }: { title: string; subtitle?: string } = $props();
</script>

<section class="mad-grain border-b border-mad-line">
	<div class="mx-auto max-w-5xl px-4 py-12 text-center sm:py-16">
		<h1 class="font-display text-4xl font-black text-mad-sand sm:text-5xl">{title}</h1>
		{#if subtitle}
			<p class="mx-auto mt-3 max-w-2xl text-lg text-mad-sand/70">{subtitle}</p>
		{/if}
	</div>
</section>
