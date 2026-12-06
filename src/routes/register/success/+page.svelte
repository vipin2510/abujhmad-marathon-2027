<script lang="ts">
	import { page } from '$app/state';
	import { Head, VStack, Text, Button, Illustration } from '$lib/ui';
	import BibCard from '$lib/patterns/BibCard.svelte';
	import { EVENT } from '$lib/config/event';
	import { formatDate } from '$lib/format';
	import { t, locale } from '$lib/i18n';

	const id = $derived(page.url.searchParams.get('id') ?? '');
	const isTeam = $derived(page.url.searchParams.get('kind') === 'team');
</script>

<Head title={$t('reg.success_title')} />

<VStack spacing="xl" align="center" textAlign="center">
	<Illustration name="drummer" size="lg" />
	<VStack spacing="xs" align="center">
		<Text variant="title" as="h1">{$t('reg.success_title')}</Text>
		<Text tone="muted" measure>{$t('reg.success_body')}</Text>
	</VStack>
	<BibCard
		{id}
		label={$t(isTeam ? 'reg.team_id_label' : 'reg.id_label')}
		caption={$t('reg.bib_caption', { dates: $t('schedule.expo.date') })}
	/>
	<VStack spacing="2xs" align="center">
		<Text variant="callout" tone="muted">{$t('reg.success_note')}</Text>
		<Text variant="callout" tone="muted">
			{formatDate(EVENT.dateISO, $locale)}, {$t('event.start_point')}, {$t('event.venue')}
		</Text>
	</VStack>
	<Button href="/" variant="secondary">{$t('reg.back_home')}</Button>
</VStack>
