<script lang="ts">
	import { Head, Section } from '$lib/ui';
	import PageHeader from '$lib/patterns/PageHeader.svelte';
	import ScheduleTimeline from '$lib/patterns/ScheduleTimeline.svelte';
	import { EVENT } from '$lib/config/event';
	import { formatDate } from '$lib/format';
	import { t, locale } from '$lib/i18n';

	const lead = $derived($t('schedule.lead', { date: formatDate(EVENT.dateISO, $locale) }));
</script>

<Head title={$t('nav.schedule')} description={lead} />
<PageHeader title={$t('nav.schedule')} {lead} />

<Section size="prose">
	<ScheduleTimeline />
</Section>
