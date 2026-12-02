<script lang="ts">
	import { page } from '$app/state';
	import { t, locale, toggleLocale } from '$lib/i18n';

	let open = $state(false);

	const links = [
		{ href: '/', key: 'nav.home' },
		{ href: '/about', key: 'nav.about' },
		{ href: '/prizes', key: 'nav.prizes' },
		{ href: '/schedule', key: 'nav.schedule' },
		{ href: '/route', key: 'nav.route' },
		{ href: '/gallery', key: 'nav.gallery' },
		{ href: '/faq', key: 'nav.faq' },
		{ href: '/contact', key: 'nav.contact' }
	];

	const isActive = (href: string) =>
		href === '/' ? page.url.pathname === '/' : page.url.pathname.startsWith(href);
</script>

<header class="sticky top-0 z-50 border-b border-mad-line bg-mad-ink/90 backdrop-blur-md">
	<nav class="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
		<a href="/" class="flex items-center gap-2" aria-label="AbujhMAD Marathon home">
			<img src="/img/logo-primary.png" alt="AbujhMAD Marathon 2027" class="h-9 w-auto sm:h-11" />
		</a>

		<!-- desktop nav -->
		<ul class="hidden items-center gap-1 lg:flex">
			{#each links as link (link.href)}
				<li>
					<a
						href={link.href}
						class="rounded-full px-3 py-2 text-sm font-semibold transition-colors hover:text-mad-mint {isActive(
							link.href
						)
							? 'text-mad-mint'
							: 'text-mad-sand/80'}"
					>
						{$t(link.key)}
					</a>
				</li>
			{/each}
		</ul>

		<div class="flex items-center gap-2">
			<button
				onclick={toggleLocale}
				class="rounded-full border border-mad-line px-3 py-2 text-sm font-bold text-mad-sand hover:border-mad-mint"
				aria-label="Switch language"
			>
				{$locale === 'hi' ? 'English' : 'हिंदी'}
			</button>
			<a href="/register" class="hidden btn-primary !px-5 !py-2 !text-sm sm:inline-flex">
				{$t('nav.register')}
			</a>
			<button
				class="rounded-lg border border-mad-line p-2 lg:hidden"
				onclick={() => (open = !open)}
				aria-label="Menu"
			>
				<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
					{#if open}
						<path d="M18 6 6 18M6 6l12 12" />
					{:else}
						<path d="M3 12h18M3 6h18M3 18h18" />
					{/if}
				</svg>
			</button>
		</div>
	</nav>

	{#if open}
		<ul class="border-t border-mad-line px-4 py-2 lg:hidden">
			{#each links as link (link.href)}
				<li>
					<a
						href={link.href}
						onclick={() => (open = false)}
						class="block rounded-lg px-3 py-3 text-base font-semibold {isActive(link.href)
							? 'text-mad-mint'
							: 'text-mad-sand/90'}"
					>
						{$t(link.key)}
					</a>
				</li>
			{/each}
			<li class="pt-2">
				<a href="/register" onclick={() => (open = false)} class="btn-primary w-full">
					{$t('nav.register')}
				</a>
			</li>
		</ul>
	{/if}
</header>
