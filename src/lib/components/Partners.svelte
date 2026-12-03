<script lang="ts">
	import { t } from '$lib/i18n';

	const logos = [
		{ src: '/img/logos/cg.png', alt: 'Government of Chhattisgarh' },
		{ src: '/img/logos/narayanpur.png', alt: 'District Administration & Police, Narayanpur' },
		{ src: '/img/logos/sail.png', alt: 'SAIL — Bhilai Steel Plant / Rawghat Mine' },
		{ src: '/img/logos/neco.png', alt: 'Jayaswal Neco Industries Limited' },
		{ src: '/img/logos/fitindia.png', alt: 'Fit India' }
	];
</script>

<section class="border-t border-mad-line bg-mad-ink-soft">
	<div class="mx-auto max-w-5xl px-4 py-14">
		<h2 class="text-center text-sm font-bold tracking-[0.2em] text-mad-sand/60 uppercase">
			{$t('home.partners_title')}
		</h2>
		<div class="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
			{#each logos as logo (logo.src)}
				<div
					class="flex items-center justify-center rounded-2xl bg-white p-5 shadow-lg transition-transform duration-300 hover:-translate-y-1"
					title={logo.alt}
				>
					<img src={logo.src} alt={logo.alt} class="h-16 w-auto object-contain" loading="lazy" />
				</div>
			{/each}
		</div>
	</div>
</section>
