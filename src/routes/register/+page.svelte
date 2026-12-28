<script lang="ts">
	import { goto } from '$app/navigation';
	import { page } from '$app/state';
	import {
		Head,
		VStack,
		Stack,
		Grid,
		Text,
		Divider,
		Show,
		FormSection,
		Button,
		Form,
		TextField,
		Picker,
		Checkbox,
		ChoiceGroup,
		StepProgress,
		Alert,
		PaymentRedirect
	} from '$lib/ui';
	import RegistrationLayout from '$lib/patterns/RegistrationLayout.svelte';
	import RegistrationSummary from '$lib/patterns/RegistrationSummary.svelte';
	import TShirt3D from '$lib/patterns/TShirt3D.svelte';
	import { t } from '$lib/i18n';
	import { collectClientMeta } from '$lib/meta';
	import {
		EVENT,
		PRICING,
		TEST_FEE,
		LEGEND_MIN_AGE,
		ageOnRaceDay,
		type Race,
		TSHIRT_SIZES,
		BLOOD_GROUPS,
		ID_TYPES,
		resolveCategory,
		isFreeDistrict
	} from '$lib/config/event';
	import { formatRupees } from '$lib/format';
	import { startPayment, type FormOrder } from '$lib/pay';

	const TOTAL = 3;
	let step = $state(1);
	let submitting = $state(false);
	let formError = $state('');
	let errors = $state<Record<string, string>>({});
	let order = $state<FormOrder | null>(null);

	let f = $state({
		mobile: '',
		race: '' as '' | Race,
		gender: '' as '' | 'Male' | 'Female',
		is_from_narayanpur: false,
		is_international: false,
		first_name: '',
		last_name: '',
		email: '',
		date_of_birth: '2004-01-01',
		pincode: '',
		state: '',
		city: '',
		blood_group: '',
		emergency_contact_name: '',
		emergency_contact_number: '',
		id_type: '',
		govt_id: '',
		wants_tshirt: true,
		t_shirt_size: 'M',
		terms: false
	});

	// Narayanpur residents: location is known, fill it in.
	$effect(() => {
		if (f.is_from_narayanpur) {
			f.city = 'Narayanpur';
			f.state = 'Chhattisgarh';
			f.pincode = f.pincode || '494661';
		}
	});

	const isTest = $derived(f.race === 'TEST');
	const free = $derived(isFreeDistrict(f.city, f.is_from_narayanpur, f.pincode));
	const category = $derived(
		f.race && f.city && f.gender ? resolveCategory(f.city, f.gender, f.race) : ''
	);
	const fee = $derived(isTest ? TEST_FEE : free ? 0 : PRICING.registrationFee);
	const total = $derived(isTest ? TEST_FEE : fee + (f.wants_tshirt ? PRICING.tshirtFee : 0));
	const feeLines = $derived(
		isTest
			? [{ label: 'Test', amount: TEST_FEE }]
			: [
					{ label: $t('reg.fee_line'), amount: fee },
					...(f.wants_tshirt ? [{ label: $t('reg.tshirt_line'), amount: PRICING.tshirtFee }] : [])
				]
	);

	const stepNames = $derived([$t('reg.step_mobile'), $t('reg.step_about'), $t('reg.step_details')]);

	// Hidden ₹1 test race — only via /register?test=1
	const showTest = $derived(page.url.searchParams.has('test'));
	const raceOptions = $derived([
		{ value: '21K', label: $t('reg.race_21k'), description: $t('reg.race_21k_sub') },
		{ value: '10K', label: $t('reg.race_10k'), description: $t('reg.race_10k_sub') },
		{
			value: 'LEGEND',
			label: $t('reg.race_legend'),
			description: $t('reg.race_legend_sub', { age: LEGEND_MIN_AGE })
		},
		...(showTest
			? [{ value: 'TEST', label: 'Test Run · ₹1', description: 'Payment test only' }]
			: [])
	]);
	const legend = $derived(f.race === 'LEGEND');

	// DOB bounds: at least 16 on race day; picker opens near 2004 (see default).
	const dobMin = '1940-01-01';
	const dobMax = `${new Date(EVENT.dateISO).getFullYear() - 16}-12-31`;

	// Mobile: digits only; 10 for Indian numbers, up to 15 for international.
	function onMobileInput(e: Event & { currentTarget: HTMLInputElement }) {
		f.mobile = e.currentTarget.value.replace(/\D/g, '').slice(0, f.is_international ? 15 : 10);
	}
	const genderOptions = $derived([
		{ value: 'Male', label: $t('reg.male') },
		{ value: 'Female', label: $t('reg.female') }
	]);
	const sizeOptions = TSHIRT_SIZES.map((s) => ({ value: s, label: s }));
	const bloodOptions = BLOOD_GROUPS.map((b) => ({ value: b, label: b }));
	const idOptions = ID_TYPES.map((i) => ({ value: i.value, label: i.label }));

	async function lookupPincode() {
		if (!/^\d{6}$/.test(f.pincode) || f.is_from_narayanpur) return;
		try {
			const res = await fetch(`/api/pincode?pin=${f.pincode}`);
			const data = await res.json();
			if (data.ok) {
				f.state = data.state;
				f.city = data.district;
			}
		} catch {
			/* manual entry still works */
		}
	}

	function validate(s: number): boolean {
		const e: Record<string, string> = {};
		if (s === 1) {
			const ok = f.is_international ? /^\d{7,15}$/.test(f.mobile) : /^[6-9]\d{9}$/.test(f.mobile);
			if (!ok) e.mobile = $t(f.is_international ? 'reg.phone_err_intl' : 'reg.phone_err');
		}
		if (s === 2 && !f.race) e.race = $t('reg.race_err');
		if (s === 2 && !f.gender) e.gender = $t('reg.gender_err');
		if (s === 3) {
			if (!f.first_name.trim()) e.first_name = $t('reg.name_err');
			if (!f.city.trim()) e.city = $t('reg.city_err');
			if (!f.date_of_birth) e.date_of_birth = $t('reg.dob_err');
			else if (legend) {
				const age = ageOnRaceDay(f.date_of_birth);
				if (age === null) e.date_of_birth = $t('reg.dob_err');
				else if (age < LEGEND_MIN_AGE)
					e.date_of_birth = $t('reg.legend_age_err', { age: LEGEND_MIN_AGE });
			}
			if (!isTest && f.wants_tshirt && !f.t_shirt_size) e.t_shirt_size = $t('reg.tshirt_size_err');
			if (!f.terms) e.terms = $t('reg.terms_err');
		}
		errors = e;
		return Object.keys(e).length === 0;
	}

	function back() {
		errors = {};
		formError = '';
		step = Math.max(1, step - 1);
	}

	function onsubmit() {
		formError = '';
		if (!validate(step)) return;
		if (step < TOTAL) step += 1;
		else submit();
	}

	async function submit() {
		submitting = true;
		try {
			const { terms: _terms, ...body } = f;
			const res = await fetch('/api/register', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ ...body, meta: collectClientMeta() })
			});
			if (!res.ok) throw new Error('register failed');
			const data = await res.json();
			const name = `${f.first_name} ${f.last_name}`.trim();

			if (data.amount === 0) {
				// The confirmation (email + WhatsApp) is sent server-side by /api/register.
				goto(`/register/success?id=${encodeURIComponent(data.id)}`);
				return;
			}

			order = await startPayment({
				id: data.id,
				amount: data.amount,
				name,
				email: f.email,
				phone: f.mobile
			});
			// Reached here only if the Checkout modal was dismissed — let them retry.
			if (!order) submitting = false;
		} catch (e) {
			console.error(e);
			formError = $t('reg.error_generic');
			submitting = false;
		}
	}
</script>

<Head title={$t('reg.title')} />

{#snippet summary()}
	<RegistrationSummary race={f.race || undefined} {category} lines={feeLines} {total} {free} />
{/snippet}

<RegistrationLayout aside={summary}>
	{#if EVENT.registrationStatus !== 'OPEN'}
		<VStack spacing="lg">
			<Text variant="title" as="h1">{$t('reg.title')}</Text>
			<Alert tone="info" title={$t('reg.closed')} />
		</VStack>
	{:else}
		<Form {onsubmit} spacing="xl" label={$t('reg.title')}>
			<StepProgress
				current={step}
				steps={stepNames}
				label={$t('reg.step_label', { n: step, total: TOTAL })}
			/>

			{#if step === 1}
				<VStack spacing="2xs">
					<Text variant="title" as="h1">{$t('reg.phone_title')}</Text>
					<Text tone="muted">{$t('reg.phone_sub')}</Text>
				</VStack>
				<FormSection>
					<TextField
						label={$t('reg.phone_label')}
						type="tel"
						inputmode="numeric"
						autocomplete="tel-national"
						maxlength={f.is_international ? 15 : 10}
						placeholder={$t('reg.ph_mobile')}
						prefix={f.is_international ? undefined : '+91'}
						bind:value={f.mobile}
						oninput={onMobileInput}
						error={errors.mobile}
					/>
					<Checkbox boxOnly bind:checked={f.is_international}>{$t('reg.international')}</Checkbox>
				</FormSection>
			{:else if step === 2}
				<VStack spacing="2xs">
					<Text variant="title" as="h1">{$t('reg.about_title')}</Text>
					<Text tone="muted">{$t('reg.sec_runner_sub')}</Text>
				</VStack>
				<FormSection>
					<ChoiceGroup
						label={$t('reg.race')}
						options={raceOptions}
						size="lg"
						columns={{ base: 1, sm: 3 }}
						bind:value={f.race}
						error={errors.race}
					/>
					<Divider />
					<ChoiceGroup
						label={$t('reg.gender')}
						options={genderOptions}
						bind:value={f.gender}
						error={errors.gender}
					/>
					<Divider />
					<Checkbox bind:checked={f.is_from_narayanpur} hint={$t('reg.from_narayanpur_hint')}>
						{$t('reg.from_narayanpur')}
					</Checkbox>
					{#if f.is_from_narayanpur}
						<Alert title={$t('reg.verify_title')}>{$t('reg.verify_body')}</Alert>
					{/if}
				</FormSection>
			{:else}
				<VStack spacing="2xs">
					<Text variant="title" as="h1">{$t('reg.details_title')}</Text>
					<Text tone="muted">{$t('reg.details_sub')}</Text>
				</VStack>

				<FormSection
					icon="user"
					title={$t('reg.sec_personal')}
					description={$t('reg.sec_personal_sub')}
				>
					<Grid columns={{ base: 1, sm: 2 }} spacing="md">
						<TextField
							label={$t('reg.first_name')}
							autocomplete="given-name"
							bind:value={f.first_name}
							error={errors.first_name}
						/>
						<TextField
							label={$t('reg.last_name')}
							autocomplete="family-name"
							optional
							bind:value={f.last_name}
						/>
						<TextField
							label={$t('reg.email')}
							type="email"
							autocomplete="email"
							optional
							placeholder={$t('reg.ph_email')}
							bind:value={f.email}
						/>
						<TextField
							label={$t('reg.dob')}
							type="date"
							autocomplete="bday"
							min={dobMin}
							max={dobMax}
							bind:value={f.date_of_birth}
							error={errors.date_of_birth}
						/>
					</Grid>
				</FormSection>

				<FormSection
					icon="home"
					title={$t('reg.sec_address')}
					description={$t('reg.sec_address_sub')}
				>
					<Grid columns={{ base: 1, sm: 3 }} spacing="md">
						<TextField
							label={$t('reg.pincode')}
							inputmode="numeric"
							autocomplete="postal-code"
							maxlength={6}
							placeholder={$t('reg.ph_pincode')}
							bind:value={f.pincode}
							onblur={lookupPincode}
							disabled={f.is_from_narayanpur}
						/>
						<TextField
							label={$t('reg.state')}
							bind:value={f.state}
							disabled={f.is_from_narayanpur}
						/>
						<TextField
							label={$t('reg.city')}
							bind:value={f.city}
							disabled={f.is_from_narayanpur}
							error={errors.city}
						/>
					</Grid>
				</FormSection>

				<FormSection
					icon="emergency"
					title={$t('reg.sec_emergency')}
					description={$t('reg.sec_emergency_sub')}
				>
					<Grid columns={{ base: 1, sm: 2 }} spacing="md">
						<TextField
							label={$t('reg.emergency_name')}
							optional
							bind:value={f.emergency_contact_name}
						/>
						<TextField
							label={$t('reg.emergency_phone')}
							optional
							type="tel"
							inputmode="numeric"
							maxlength={10}
							prefix="+91"
							placeholder={$t('reg.ph_mobile')}
							bind:value={f.emergency_contact_number}
						/>
					</Grid>
					<ChoiceGroup
						label={$t('reg.blood_group')}
						optional
						options={bloodOptions}
						bind:value={f.blood_group}
						size="sm"
					/>
				</FormSection>

				<FormSection icon="shirt" title={$t('reg.sec_kit')}>
					{#if !isTest}
						<div class="tshirt-preview">
							<TShirt3D />
						</div>
					{/if}
					<Checkbox bind:checked={f.wants_tshirt}>
						{$t('reg.want_tshirt', { fee: formatRupees(PRICING.tshirtFee) })}
					</Checkbox>
					{#if f.wants_tshirt}
						<ChoiceGroup
							label={$t('reg.tshirt_size')}
							options={sizeOptions}
							bind:value={f.t_shirt_size}
							size="sm"
							error={errors.t_shirt_size}
						/>
					{/if}
				</FormSection>

				<Show below="lg">{@render summary()}</Show>

				<Checkbox bind:checked={f.terms} error={errors.terms}>{$t('reg.terms')}</Checkbox>
			{/if}

			{#if formError}<Alert tone="danger" title={formError} />{/if}

			<Stack axis={{ base: 'v-reverse', sm: 'h' }} spacing="sm">
				{#if step > 1}
					<Button
						variant="outline"
						size="lg"
						icon="chevron-left"
						onclick={back}
						disabled={submitting}
					>
						{$t('common.back')}
					</Button>
				{/if}
				<Button
					type="submit"
					size="lg"
					full
					loading={submitting}
					iconEnd={step < TOTAL ? 'chevron-right' : undefined}
				>
					{#if step < TOTAL}
						{$t('common.next')}
					{:else if submitting && total > 0}
						{$t('reg.redirecting')}
					{:else if total === 0}
						{$t('reg.pay_free')}
					{:else}
						{$t('reg.pay', { amount: formatRupees(total) })}
					{/if}
				</Button>
			</Stack>
		</Form>
	{/if}
</RegistrationLayout>

{#if order}<PaymentRedirect url={order.url} fields={order.fields} />{/if}

<style>
	/* Keep the 3D preview a sensible size inside the form column. */
	.tshirt-preview {
		max-width: 20rem;
		margin: 0 auto 0.25rem;
		width: 100%;
	}
</style>
