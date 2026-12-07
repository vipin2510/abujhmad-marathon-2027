<!-- /ui-kit — every view and variant, for design review (dev only). -->
<script lang="ts">
	import {
		Head,
		Section,
		VStack,
		HStack,
		Stack,
		Grid,
		Box,
		Text,
		Button,
		IconButton,
		Badge,
		Icon,
		Link,
		Illustration,
		FigureBand,
		TextField,
		Picker,
		Checkbox,
		ChoiceGroup,
		StepProgress,
		Alert,
		Disclosure,
		Divider,
		LinkCard,
		type IconName,
		type FigureName
	} from '$lib/ui';
	import BibCard from '$lib/patterns/BibCard.svelte';
	import RegistrationSummary from '$lib/patterns/RegistrationSummary.svelte';
	import PrizeTable from '$lib/patterns/PrizeTable.svelte';
	import ThemeToggle from '$lib/patterns/ThemeToggle.svelte';
	import LocaleToggle from '$lib/patterns/LocaleToggle.svelte';
	import { ICONS } from '$lib/ui/content/icons';
	import { FIGURES } from '$lib/ui/content/figures';

	let name = $state('');
	let size = $state('M');
	let gender = $state('');
	let agreed = $state(false);
	let blood = $state('');

	const icons = Object.keys(ICONS) as IconName[];
	const figures = Object.keys(FIGURES) as FigureName[];
	const surfaces = ['surface', 'raised', 'sunken', 'strong', 'bib', 'paper'] as const;
</script>

<Head title="UI kit" />

<Section size="wide" paddingY="xl" border="bottom">
	<HStack justify="between" wrap spacing="md">
		<VStack spacing="2xs">
			<Text variant="title" as="h1">UI kit</Text>
			<Text tone="muted">Every view in $lib/ui. Toggle theme and language to check both.</Text>
		</VStack>
		<HStack spacing="xs"><LocaleToggle /><ThemeToggle /></HStack>
	</HStack>
</Section>

<Section size="wide">
	<VStack spacing="3xl">
		<VStack spacing="md">
			<Text variant="heading" as="h2" tone="accent">Type</Text>
			<Text variant="display">Display, abujhmad 2027</Text>
			<Text variant="title">Title, अबूझमाड़ के दिल से</Text>
			<Text variant="heading">Heading, race categories</Text>
			<Text measure>
				Body. AbujhMAD Marathon brings runners into Narayanpur. अबूझमाड़ मैराथन आपको नारायणपुर के जंगलों से
				होकर ले जाती है।
			</Text>
			<Text variant="callout" tone="muted">Callout, muted</Text>
			<Text variant="caption" tone="subtle">Caption, subtle</Text>
			<Text variant="numeral" tone="accent">AB12</Text>
		</VStack>

		<VStack spacing="md">
			<Text variant="heading" as="h2" tone="accent">Surfaces</Text>
			<Grid columns={{ base: 2, md: 3, lg: 6 }} spacing="sm">
				{#each surfaces as s (s)}
					<Box background={s} radius="surface" padding="lg" border>
						<Text variant="label" tone="inherit">{s}</Text>
					</Box>
				{/each}
			</Grid>
		</VStack>

		<VStack spacing="md">
			<Text variant="heading" as="h2" tone="accent">Buttons</Text>
			<HStack spacing="sm" wrap>
				<Button>Primary</Button>
				<Button variant="secondary">Secondary</Button>
				<Button variant="outline">Outline</Button>
				<Button variant="ghost" iconEnd="chevron-right">Ghost</Button>
				<Button loading>Loading</Button>
				<Button disabled>Disabled</Button>
				<Button size="sm" icon="language">Small</Button>
				<Button size="lg">Large</Button>
				<IconButton icon="menu" label="Menu" />
				<IconButton icon="close" label="Close" variant="outline" />
			</HStack>
			<Box background="strong" padding="lg" radius="surface">
				<HStack spacing="sm" wrap><Button variant="contrast">Contrast on earth</Button></HStack>
			</Box>
		</VStack>

		<VStack spacing="md">
			<Text variant="heading" as="h2" tone="accent">Badges, links, alerts</Text>
			<HStack spacing="sm" wrap>
				<Badge>Neutral</Badge><Badge tone="accent">Accent</Badge><Badge tone="strong">Strong</Badge>
				<Link href="/ui-kit">Accent link</Link><Link href="/ui-kit" tone="muted">Muted link</Link>
			</HStack>
			<Alert tone="info" title="Info">Registration opens soon.</Alert>
			<Alert tone="success" title="Your race category">Narayanpur Open 21 KM</Alert>
			<Alert tone="danger" title="We couldn’t save your registration.">
				Check your connection and try again.
			</Alert>
		</VStack>

		<Grid columns={{ base: 1, md: 2 }} spacing="2xl">
			<VStack spacing="md">
				<Text variant="heading" as="h2" tone="accent">Form</Text>
				<StepProgress current={2} steps={['Mobile', 'About you', 'Details']} label="Step 2 of 3" />
				<TextField label="First name" bind:value={name} />
				<TextField
					label="Mobile number"
					prefix="+91"
					type="tel"
					error="Enter a 10-digit mobile number"
				/>
				<TextField label="Email" optional hint="We’ll send your bib details here." />
				<Picker
					label="Blood group"
					options={[
						{ value: 'A+', label: 'A+' },
						{ value: 'O+', label: 'O+' }
					]}
					bind:value={blood}
				/>
				<ChoiceGroup
					label="Gender"
					options={[
						{ value: 'm', label: 'Male' },
						{ value: 'f', label: 'Female' }
					]}
					bind:value={gender}
				/>
				<ChoiceGroup
					label="T-shirt size"
					options={['S', 'M', 'L', 'XL', 'XXL'].map((v) => ({ value: v, label: v }))}
					bind:value={size}
					columns={5}
					size="sm"
				/>
				<Checkbox
					bind:checked={agreed}
					hint="Registration is free for Narayanpur district runners."
				>
					I live in Narayanpur district
				</Checkbox>
				<Checkbox error="Accept the terms to continue">I accept the terms</Checkbox>
			</VStack>
			<VStack spacing="md">
				<Text variant="heading" as="h2" tone="accent">Registration pieces</Text>
				<LinkCard href="/ui-kit" icon="user" title="Just me" description="Register one runner" />
				<RegistrationSummary
					category="Open 21 KM"
					lines={[
						{ label: 'Registration', amount: 299 },
						{ label: 'T-shirt', amount: 200 }
					]}
					total={499}
				/>
				<BibCard id="7KQ2" label="Registration ID" caption="Show this at the Bib Expo, 19–20 Feb" />
				<PrizeTable title="21 km Open" prizes={[100000, 50000, 20000, 15000]} />
			</VStack>
		</Grid>

		<VStack spacing="md">
			<Text variant="heading" as="h2" tone="accent">Disclosure</Text>
			<VStack spacing="none" border="top">
				<Disclosure summary="Who can take part?" open>Anyone aged 16 or older.</Disclosure>
				<Disclosure summary="How do I collect my bib?">At the Bib Expo.</Disclosure>
			</VStack>
		</VStack>

		<VStack spacing="md">
			<Text variant="heading" as="h2" tone="accent">Icons</Text>
			<Grid columns={{ base: 4, sm: 6, lg: 6 }} spacing="sm">
				{#each icons as i (i)}
					<VStack spacing="2xs" align="center" padding="sm" border radius="control">
						<Icon name={i} size="lg" /><Text variant="caption" tone="muted">{i}</Text>
					</VStack>
				{/each}
			</Grid>
		</VStack>

		<VStack spacing="md">
			<Text variant="heading" as="h2" tone="accent">Tribal figures</Text>
			<HStack spacing="xl" wrap align="end">
				{#each figures as fig (fig)}
					<VStack spacing="2xs" align="center">
						<Illustration name={fig} size="lg" /><Text variant="caption" tone="muted">{fig}</Text>
					</VStack>
				{/each}
			</HStack>
			<FigureBand animate />
			<Box background="strong" radius="surface" padding="lg">
				<HStack spacing="lg" wrap align="end">
					{#each figures as fig (fig)}<Illustration name={fig} size="md" onStrong />{/each}
				</HStack>
			</Box>
		</VStack>

		<VStack spacing="md">
			<Text variant="heading" as="h2" tone="accent">Layout</Text>
			<Stack axis={{ base: 'v', md: 'h' }} spacing="md">
				<Box background="sunken" padding="md" radius="control" grow>
					<Text>Stack: vertical on phones</Text>
				</Box>
				<Box background="sunken" padding="md" radius="control" grow>
					<Text>horizontal from md</Text>
				</Box>
			</Stack>
			<Divider />
		</VStack>
	</VStack>
</Section>
