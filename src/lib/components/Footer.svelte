<script lang="ts">
	import { t } from '$lib/i18n';
	import { EVENT } from '$lib/config/event';
</script>

<footer class="mad-grain border-t border-mad-line bg-mad-ink-soft">
	<div class="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
		<div class="sm:col-span-2 lg:col-span-1">
			<img src="/img/logo-primary.png" alt="AbujhMAD Marathon 2027" class="h-12 w-auto" />
			<p class="mt-3 max-w-xs text-sm text-mad-sand/70">{EVENT.edition} · {EVENT.year}</p>
			<p class="mt-1 text-sm text-mad-sand/70">{EVENT.venue}</p>
		</div>

		<div>
			<h3 class="mb-3 text-sm font-bold tracking-wide text-mad-mint uppercase">{$t('nav.home')}</h3>
			<ul class="space-y-2 text-sm text-mad-sand/80">
				<li><a href="/about" class="hover:text-mad-mint">{$t('nav.about')}</a></li>
				<li><a href="/prizes" class="hover:text-mad-mint">{$t('nav.prizes')}</a></li>
				<li><a href="/schedule" class="hover:text-mad-mint">{$t('nav.schedule')}</a></li>
				<li><a href="/route" class="hover:text-mad-mint">{$t('nav.route')}</a></li>
			</ul>
		</div>

		<div>
			<h3 class="mb-3 text-sm font-bold tracking-wide text-mad-mint uppercase">{$t('nav.contact')}</h3>
			<ul class="space-y-2 text-sm text-mad-sand/80">
				<li><a href="/faq" class="hover:text-mad-mint">{$t('nav.faq')}</a></li>
				<li><a href={`mailto:${EVENT.supportEmail}`} class="hover:text-mad-mint">{EVENT.supportEmail}</a></li>
				<li><a href={EVENT.instagram} class="hover:text-mad-mint" target="_blank" rel="noreferrer">Instagram</a></li>
			</ul>
		</div>

		<div>
			<h3 class="mb-3 text-sm font-bold tracking-wide text-mad-mint uppercase">{$t('nav.register')}</h3>
			<a href="/register" class="btn-primary !px-5 !py-2 !text-sm">{$t('home.cta')}</a>
		</div>
	</div>
	<div class="border-t border-mad-line py-5 text-center text-xs text-mad-sand/50">
		© {EVENT.year} {EVENT.name}. Narayanpur, Chhattisgarh.
	</div>
</footer>
