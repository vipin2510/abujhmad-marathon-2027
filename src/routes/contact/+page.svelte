<script lang="ts">
	import PageTitle from '$lib/components/PageTitle.svelte';
	import { t } from '$lib/i18n';
	import { EVENT } from '$lib/config/event';
</script>

<svelte:head><title>Contact — {EVENT.name} {EVENT.year}</title></svelte:head>

<PageTitle title={$t('nav.contact')} subtitle="We’re here to help" />

<section class="mx-auto max-w-xl px-4 py-14">
	<div class="space-y-4">
		<a href={`mailto:${EVENT.supportEmail}`} class="mad-card flex items-center gap-4 p-5 hover:border-mad-mint">
			<span class="text-3xl">✉️</span>
			<div>
				<div class="text-sm text-mad-sand/60">Email</div>
				<div class="font-bold text-mad-sand">{EVENT.supportEmail}</div>
			</div>
		</a>
		<a href={`tel:${EVENT.supportPhone.replace(/\s/g, '')}`} class="mad-card flex items-center gap-4 p-5 hover:border-mad-mint">
			<span class="text-3xl">📞</span>
			<div>
				<div class="text-sm text-mad-sand/60">Phone</div>
				<div class="font-bold text-mad-sand">{EVENT.supportPhone}</div>
			</div>
		</a>
		<div class="mad-card flex items-center gap-4 p-5">
			<span class="text-3xl">📍</span>
			<div>
				<div class="text-sm text-mad-sand/60">Venue</div>
				<div class="font-bold text-mad-sand">{EVENT.startPoint}, {EVENT.venue}</div>
			</div>
		</div>
	</div>
</section>
