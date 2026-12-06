<script lang="ts">
	import { Head, Section } from '$lib/ui';
	import PageHeader from '$lib/patterns/PageHeader.svelte';
	import FaqList from '$lib/patterns/FaqList.svelte';
	import { EVENT } from '$lib/config/event';
	import { t } from '$lib/i18n';

	const lead = $derived($t('faq.lead', { email: EVENT.supportEmail }));
</script>

<Head title={$t('nav.faq')} description={lead} />
<PageHeader title={$t('nav.faq')} {lead} />

<Section size="prose">
	<FaqList />
</Section>
