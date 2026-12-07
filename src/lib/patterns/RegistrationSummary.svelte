<!--
  RegistrationSummary — what you're signing up for and what it costs.
  Sticky beside the form on desktop; inline at the last step on phones.
-->
<script lang="ts">
	import { Box, VStack, HStack, Text, Icon, Badge, Divider, Link, type IconName } from '$lib/ui';
	import { EVENT, type Race } from '$lib/config/event';
	import { formatDate, formatTime, formatRupees } from '$lib/format';
	import { t, locale } from '$lib/i18n';

	let {
		race,
		category = '',
		showCategory = true,
		lines = [],
		total,
		free = false
	}: {
		/** chosen race; before a choice the facts list both distances */
		race?: Race;
		category?: string;
		showCategory?: boolean;
		lines?: { label: string; amount: number }[];
		total?: number;
		free?: boolean;
	} = $props();

	const RACE_LABEL = {
		'21K': 'event.distance',
		'10K': 'reg.race_10k',
		LEGEND: 'reg.race_legend'
	} as const;
	const money = (n: number) => (n === 0 ? $t('reg.free') : formatRupees(n));
	const facts = $derived<{ icon: IconName; text: string }[]>([
		{ icon: 'route', text: race ? $t(RACE_LABEL[race]) : $t('event.distances') },
		{
			icon: 'calendar',
			text: `${formatDate(EVENT.dateISO, $locale)}, ${formatTime(EVENT.dateISO, $locale)}`
		},
		{ icon: 'pin', text: `${$t('event.start_point')}, ${$t('event.venue')}` }
	]);
</script>

<Box background="raised" border radius="surface" clip aria-live="polite">
	<VStack spacing="none">
		<Box padding={{ base: 'md', sm: 'lg' }} border="bottom">
			<VStack spacing="md">
				<VStack spacing="3xs">
					<Text variant="caption" tone="muted" weight="semibold">{$t('reg.your_race')}</Text>
					<Text variant="heading" as="p">{EVENT.name} 2027</Text>
				</VStack>
				<VStack spacing="xs">
					{#each facts as f (f.icon)}
						<HStack spacing="xs" align="start">
							<Icon name={f.icon} size="sm" tone="accent" />
							<Text variant="callout">{f.text}</Text>
						</HStack>
					{/each}
				</VStack>
				{#if showCategory}
					<VStack spacing="2xs">
						<Text variant="caption" tone="muted" weight="semibold">{$t('reg.category')}</Text>
						{#if category}
							<Badge tone="accent">{category}</Badge>
						{:else}
							<Text variant="caption" tone="subtle">{$t('reg.category_pending')}</Text>
						{/if}
					</VStack>
				{/if}
			</VStack>
		</Box>

		{#if total !== undefined}
			<Box padding={{ base: 'md', sm: 'lg' }} border="bottom">
				<VStack spacing="sm">
					<Text variant="caption" tone="muted" weight="semibold">{$t('reg.summary_title')}</Text>
					{#each lines as line (line.label)}
						<HStack justify="between" spacing="sm">
							<Text variant="callout">{line.label}</Text>
							<Text variant="callout" tabular>{money(line.amount)}</Text>
						</HStack>
					{/each}
					<Divider />
					<HStack justify="between" spacing="sm">
						<Text variant="label">{$t('reg.total')}</Text>
						<Text variant="heading" as="p" tabular>{money(total)}</Text>
					</HStack>
				</VStack>
			</Box>
		{/if}

		<Box padding={{ base: 'md', sm: 'lg' }} background="sunken">
			<VStack spacing="xs">
				{#if free}
					<HStack spacing="xs" align="start">
						<Icon name="success" size="sm" tone="success" />
						<Text variant="caption" tone="muted">{$t('reg.free_note')}</Text>
					</HStack>
				{:else}
					<HStack spacing="xs" align="start">
						<Icon name="lock" size="sm" tone="muted" />
						<Text variant="caption" tone="muted">{$t('reg.secure')}</Text>
					</HStack>
				{/if}
				<HStack spacing="xs" align="start">
					<Icon name="mail" size="sm" tone="muted" />
					<Text variant="caption" tone="muted">
						<Link href="mailto:{EVENT.supportEmail}">
							{$t('reg.help', { email: EVENT.supportEmail })}
						</Link>
					</Text>
				</HStack>
			</VStack>
		</Box>
	</VStack>
</Box>
