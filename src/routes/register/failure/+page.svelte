<script lang="ts">
	import { Head, VStack, Stack, Text, Button, Illustration } from '$lib/ui';
	import { t } from '$lib/i18n';
</script>

<Head title={$t('reg.fail_title')} />

<VStack spacing="xl" align="center" textAlign="center">
	<Illustration name="runner" size="lg" />
	<VStack spacing="xs" align="center">
		<Text variant="title" as="h1">{$t('reg.fail_title')}</Text>
		<Text tone="muted" measure>{$t('reg.fail_body')}</Text>
	</VStack>
	<Stack axis={{ base: 'v', sm: 'h' }} spacing="sm" width="full" justify="center">
		<Button href="/register" size="lg">{$t('reg.try_again')}</Button>
		<Button href="/contact" size="lg" variant="secondary">{$t('nav.contact')}</Button>
	</Stack>
</VStack>
