<script lang="ts">
	import { Head, VStack, Grid, Show, Text, Button, Form, FormSection, TextField, Checkbox, Alert, PaymentRedirect } from '$lib/ui';
	import RegistrationLayout from '$lib/patterns/RegistrationLayout.svelte';
	import RegistrationSummary from '$lib/patterns/RegistrationSummary.svelte';
	import { t } from '$lib/i18n';
	import { PRICING } from '$lib/config/event';
	import { formatRupees } from '$lib/format';
	import { startPayment, type FormOrder } from '$lib/pay';

	let f = $state({ team_name: '', mobile: '', email: '', wants_tshirt: false, terms: false });
	let submitting = $state(false);
	let formError = $state('');
	let errors = $state<Record<string, string>>({});
	let order = $state<FormOrder | null>(null);

	const fee = PRICING.registrationFee * 4;
	const total = $derived(fee + (f.wants_tshirt ? PRICING.teamTshirtFee : 0));
	const feeLines = $derived([
		{ label: $t('reg.fee_team'), amount: fee },
		...(f.wants_tshirt ? [{ label: $t('reg.tshirt_team_line'), amount: PRICING.teamTshirtFee }] : [])
	]);

	function validate(): boolean {
		const e: Record<string, string> = {};
		if (!f.team_name.trim()) e.team_name = $t('reg.team_name_err');
		if (!/^[6-9]\d{9}$/.test(f.mobile)) e.mobile = $t('reg.phone_err');
		if (!f.terms) e.terms = $t('reg.terms_err');
		errors = e;
		return Object.keys(e).length === 0;
	}

	async function onsubmit() {
		formError = '';
		if (!validate()) return;
		submitting = true;
		try {
			const res = await fetch('/api/register-team', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					team_name: f.team_name,
					mobile: f.mobile,
					email: f.email,
					wants_tshirt: f.wants_tshirt
				})
			});
			if (!res.ok) throw new Error('register-team failed');
			const data = await res.json();
			order = await startPayment({
				kind: 'team',
				id: data.id,
				amount: data.amount,
				name: f.team_name,
				email: f.email,
				phone: f.mobile
			});
		} catch (e) {
			console.error(e);
			formError = $t('reg.error_generic');
			submitting = false;
		}
	}
</script>

<Head title={$t('reg.team_title')} />

{#snippet summary()}
	<RegistrationSummary showCategory={false} lines={feeLines} {total} />
{/snippet}

<RegistrationLayout aside={summary}>
	<Form {onsubmit} spacing="xl" label={$t('reg.team_title')}>
		<VStack spacing="2xs">
			<Text variant="title" as="h1">{$t('reg.team_title')}</Text>
			<Text tone="muted">{$t('reg.team_sub2')}</Text>
		</VStack>

		<FormSection>
			<TextField
				label={$t('reg.team_name')}
				placeholder={$t('reg.ph_team')}
				bind:value={f.team_name}
				error={errors.team_name}
			/>
		</FormSection>

		<FormSection icon="phone" title={$t('reg.sec_contact')} description={$t('reg.sec_contact_sub')}>
			<Grid columns={{ base: 1, sm: 2 }} spacing="md">
				<TextField
					label={$t('reg.phone_label')}
					type="tel"
					inputmode="numeric"
					autocomplete="tel-national"
					maxlength={10}
					prefix="+91"
					placeholder={$t('reg.ph_mobile')}
					bind:value={f.mobile}
					error={errors.mobile}
				/>
				<TextField
					label={$t('reg.email')}
					type="email"
					autocomplete="email"
					optional
					placeholder={$t('reg.ph_email')}
					bind:value={f.email}
				/>
			</Grid>
		</FormSection>

		<FormSection icon="shirt" title={$t('reg.sec_kit')}>
			<Checkbox bind:checked={f.wants_tshirt}>
				{$t('reg.team_tshirt', { fee: formatRupees(PRICING.teamTshirtFee) })}
			</Checkbox>
		</FormSection>

		<Show below="lg">{@render summary()}</Show>

		<FormSection>
			<Checkbox bind:checked={f.terms} error={errors.terms}>{$t('reg.terms')}</Checkbox>
		</FormSection>

		{#if formError}<Alert tone="danger" title={formError} />{/if}

		<Button type="submit" size="lg" full loading={submitting}>
			{submitting ? $t('reg.redirecting') : $t('reg.pay', { amount: formatRupees(total) })}
		</Button>
	</Form>
</RegistrationLayout>

{#if order}<PaymentRedirect url={order.url} fields={order.fields} />{/if}
