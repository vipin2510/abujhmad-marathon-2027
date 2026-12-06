<script lang="ts">
	import { Head, Section } from '$lib/ui';
	import PageHeader from '$lib/patterns/PageHeader.svelte';
	import ContactList from '$lib/patterns/ContactList.svelte';
	import { t } from '$lib/i18n';
</script>

<Head title={$t('nav.contact')} description={$t('contact.lead')} />
<PageHeader title={$t('nav.contact')} lead={$t('contact.lead')} />

<Section size="prose">
	<ContactList />
</Section>
