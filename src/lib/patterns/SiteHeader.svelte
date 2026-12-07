<script lang="ts">
	import { page } from '$app/state';
	import {
		Box,
		Container,
		HStack,
		VStack,
		Show,
		Logo,
		Link,
		Button,
		IconButton,
		Sheet,
		Divider
	} from '$lib/ui';
	import LocaleToggle from './LocaleToggle.svelte';
	import ThemeToggle from './ThemeToggle.svelte';
	import { NAV } from '$lib/content/nav';
	import { t } from '$lib/i18n';

	let menuOpen = $state(false);
	const isActive = (href: string) => page.url.pathname.startsWith(href);
	const close = () => (menuOpen = false);
</script>

<Box as="header" sticky="top" layer="overlay" background="surface" border="bottom">
	<Container size="wide">
		<HStack spacing="md" justify="between" height="header">
			<Box href="/" aria-label={$t('nav.home')}><Logo size="sm" /></Box>

			<Show above="lg">
				<HStack as="nav" aria-label={$t('nav.main')} spacing="3xs">
					{#each NAV as item (item.href)}
						<Link href={item.href} tone="default" block pad current={isActive(item.href)}>
							{$t(item.key)}
						</Link>
					{/each}
				</HStack>
			</Show>

			<HStack spacing="xs">
				<LocaleToggle />
				<Show above="sm"><ThemeToggle /></Show>
				<Show above="lg">
					<Button href="/register" size="sm">{$t('nav.register')}</Button>
				</Show>
				<Show below="lg">
					<IconButton
						icon="menu"
						label={$t('nav.menu')}
						expanded={menuOpen}
						onclick={() => (menuOpen = true)}
					/>
				</Show>
			</HStack>
		</HStack>
	</Container>
</Box>

<Sheet bind:open={menuOpen} label={$t('nav.main')} closeLabel={$t('nav.close')}>
	<VStack as="nav" aria-label={$t('nav.main')} spacing="none" grow>
		<Link href="/" tone="default" block pad current={page.url.pathname === '/'} onclick={close}>
			{$t('nav.home')}
		</Link>
		{#each NAV as item (item.href)}
			<Link href={item.href} tone="default" block pad current={isActive(item.href)} onclick={close}>
				{$t(item.key)}
			</Link>
		{/each}
	</VStack>
	<Divider />
	<HStack justify="between" paddingY="xs">
		<ThemeToggle />
	</HStack>
	<Button href="/register" size="lg" full onclick={close}>{$t('nav.register')}</Button>
</Sheet>
