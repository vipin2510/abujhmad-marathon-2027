<!-- MobileRegisterBar — the register button stays in reach on phones. -->
<script lang="ts">
	import { Box, Show, Button } from '$lib/ui';
	import { t } from '$lib/i18n';
</script>

<Show below="md">
	<Box sticky="bottom" layer="raised" background="surface" border="top" paddingX="md" paddingY="sm">
		<Button href="/register" size="lg" full>{$t('home.cta')}</Button>
	</Box>
</Show>
