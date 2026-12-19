<script lang="ts">
	import { VStack, HStack, Icon, Text, Link, type IconName } from '$lib/ui';
	import { EVENT } from '$lib/config/event';
	import { t } from '$lib/i18n';

	const items = $derived<
		{ icon: IconName; label: string; value: string; href?: string; external?: boolean }[]
	>([
		{
			icon: 'mail',
			label: $t('contact.email'),
			value: EVENT.supportEmail,
			href: `mailto:${EVENT.supportEmail}`
		},
		{
			icon: 'phone',
			label: $t('contact.phone'),
			value: EVENT.supportPhone,
			href: `tel:${EVENT.supportPhone.replace(/\s/g, '')}`
		},
		...EVENT.queryContacts.map((c) => ({
			icon: 'phone' as IconName,
			label: c.name,
			value: c.phone,
			href: `tel:${c.phone.replace(/\s/g, '')}`
		})),
		{
			icon: 'pin',
			label: $t('contact.venue'),
			value: `${$t('event.start_point')}, ${$t('event.venue')}`
		}
	]);
</script>

<VStack as="ul" spacing="none" border="top">
	{#each items as item (item.value)}
		<HStack as="li" spacing="md" paddingY="md" border="bottom" align="start">
			<Icon name={item.icon} size="lg" tone="accent" />
			<VStack spacing="none">
				<Text variant="caption" tone="muted">{item.label}</Text>
				{#if item.href}
					<Link href={item.href} tone="default" external={item.external}>
						<Text variant="heading" as="span">{item.value}</Text>
					</Link>
				{:else}
					<Text variant="heading" as="p">{item.value}</Text>
				{/if}
			</VStack>
		</HStack>
	{/each}
</VStack>
