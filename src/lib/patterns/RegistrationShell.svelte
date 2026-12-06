<!-- RegistrationShell — focused chrome for the /register flow: logo, language, theme, exit. -->
<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Box, Container, HStack, VStack, Logo, IconButton } from '$lib/ui';
	import LocaleToggle from './LocaleToggle.svelte';
	import ThemeToggle from './ThemeToggle.svelte';
	import { t } from '$lib/i18n';

	let { children }: { children: Snippet } = $props();
</script>

<VStack spacing="none" height="screen">
	<Box as="header" border="bottom" background="surface" sticky="top" layer="overlay">
		<Container size="content">
			<HStack justify="between" paddingY="xs" spacing="sm">
				<Box href="/" aria-label={$t('nav.home')}><Logo size="sm" /></Box>
				<HStack spacing="2xs">
					<LocaleToggle />
					<ThemeToggle />
					<IconButton icon="close" href="/" label={$t('reg.close')} />
				</HStack>
			</HStack>
		</Container>
	</Box>
	<Box as="main" grow>
		<Container size="content" paddingY={{ base: 'xl', md: '2xl' }}>
			{@render children()}
		</Container>
	</Box>
</VStack>
