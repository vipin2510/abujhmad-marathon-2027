<script lang="ts">
	import {
		Box,
		Container,
		Grid,
		VStack,
		HStack,
		Logo,
		Text,
		Link,
		Button,
		Divider,
		FigureBand,
		Icon
	} from '$lib/ui';
	import { FOOTER_EXPLORE, FOOTER_HELP, FOOTER_LEGAL } from '$lib/content/nav';
	import { EVENT } from '$lib/config/event';
	import { t } from '$lib/i18n';
</script>

<Box as="footer" background="raised">
	<FigureBand height="sm" />
	<Container size="wide" paddingY={{ base: '2xl', md: '3xl' }}>
		<VStack spacing="2xl">
			<Grid columns={{ base: 1, sm: 2, lg: 4 }} spacing="xl">
				<VStack spacing="sm" align="start">
					<Logo size="md" />
					<Text variant="callout" tone="muted">{$t('footer.about')}</Text>
				</VStack>

				<VStack spacing="2xs" as="nav" aria-label={$t('footer.explore')}>
					<Text variant="label" tone="muted">{$t('footer.explore')}</Text>
					{#each FOOTER_EXPLORE as item (item.href)}
						<Link href={item.href} tone="default" block>{$t(item.key)}</Link>
					{/each}
				</VStack>

				<VStack spacing="2xs" as="nav" aria-label={$t('footer.help')}>
					<Text variant="label" tone="muted">{$t('footer.help')}</Text>
					{#each FOOTER_HELP as item (item.href)}
						<Link href={item.href} tone="default" block>{$t(item.key)}</Link>
					{/each}
					<Link href="mailto:{EVENT.supportEmail}" tone="default" block>
						<HStack spacing="xs"><Icon name="mail" size="sm" />{EVENT.supportEmail}</HStack>
					</Link>
					<Link href={EVENT.instagram} tone="default" block external>
						<HStack spacing="xs">
							<Icon name="instagram" size="sm" />{$t('contact.instagram')}
						</HStack>
					</Link>
				</VStack>

				<VStack spacing="sm" align="start">
					<Button href="/register">{$t('home.cta')}</Button>
				</VStack>
			</Grid>
			<Divider />
			<HStack spacing="md" wrap as="nav" aria-label="Legal">
				{#each FOOTER_LEGAL as item (item.href)}
					<Link href={item.href} tone="muted"><Text variant="caption">{$t(item.key)}</Text></Link>
				{/each}
			</HStack>
			<Text variant="caption" tone="subtle">{$t('footer.rights', { year: EVENT.year })}</Text>
		</VStack>
	</Container>
</Box>
