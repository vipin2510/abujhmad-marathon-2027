<script lang="ts">
	import { Head, Section, VStack } from '$lib/ui';
	import PageHeader from '$lib/patterns/PageHeader.svelte';
	import RoutePlaceholder from '$lib/patterns/RoutePlaceholder.svelte';
	import StatList from '$lib/patterns/StatList.svelte';
	import { EVENT } from '$lib/config/event';
	import { formatTime } from '$lib/format';
	import { t, locale } from '$lib/i18n';
</script>

<Head title={$t('nav.route')} description={$t('route.lead')} />
<PageHeader title={$t('nav.route')} lead={$t('route.lead')} />

<Section size="content">
	<VStack spacing="xl">
		<RoutePlaceholder />
		<StatList
			items={[
				{ icon: 'route', value: $t('common.km', { n: 21 }), label: $t('route.distance') },
				{ icon: 'flag', value: formatTime(EVENT.dateISO, $locale), label: $t('route.flag_off') },
				{ icon: 'water', value: '4+', label: $t('route.water') }
			]}
		/>
	</VStack>
</Section>
