<script lang="ts">
	import { locale, toggleLocale } from '$lib/i18n';
</script>

<div class="border-b border-mad-line bg-mad-ink/90 backdrop-blur-md">
	<div class="mx-auto flex max-w-2xl items-center justify-between px-4 py-3">
		<a href="/" aria-label="Home">
			<img src="/img/logo-primary.png" alt="AbujhMAD Marathon 2027" class="h-9 w-auto" />
		</a>
		<button
			onclick={toggleLocale}
			class="rounded-full border border-mad-line px-3 py-1.5 text-sm font-bold text-mad-sand hover:border-mad-mint"
		>
			{$locale === 'hi' ? 'English' : 'हिंदी'}
		</button>
	</div>
</div>
