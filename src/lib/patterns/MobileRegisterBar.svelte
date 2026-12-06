<!--
  MobileRegisterBar — the register button stays in reach on phones. On the
  home page it waits until the hero (which has its own button) scrolls away.
-->
<script lang="ts">
	import { page } from '$app/state';
	import { Show, Dock, Button } from '$lib/ui';
	import { t } from '$lib/i18n';

	let scrollY = $state(0);
	let innerHeight = $state(800);
	const visible = $derived(page.url.pathname !== '/' || scrollY > innerHeight * 0.75);
</script>

<svelte:window bind:scrollY bind:innerHeight />

<Show below="md">
	<Dock {visible}>
		<Button href="/register" size="lg" full>{$t('home.cta')}</Button>
	</Dock>
</Show>
