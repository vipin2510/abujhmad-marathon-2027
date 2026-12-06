<script lang="ts">
	import { Head, VStack, Text, LinkCard, Alert } from '$lib/ui';
	import { EVENT } from '$lib/config/event';
	import { t } from '$lib/i18n';
</script>

<Head title={$t('reg.title')} />

<VStack spacing="xl">
	<VStack spacing="xs">
		<Text variant="title" as="h1">{$t('reg.title')}</Text>
		<Text tone="muted">{$t('reg.choose')}</Text>
	</VStack>

	{#if EVENT.registrationStatus !== 'OPEN'}
		<Alert tone="info" title={$t('reg.closed')} />
	{:else}
		<VStack spacing="sm">
			<LinkCard href="/register/individual" icon="user" title={$t('reg.individual')} description={$t('reg.individual_sub')} />
			<LinkCard href="/register/team" icon="users" title={$t('reg.team')} description={$t('reg.team_sub')} />
		</VStack>
	{/if}
</VStack>
