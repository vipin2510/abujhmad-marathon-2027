<script lang="ts">
	import { goto } from '$app/navigation';
	import {
		Head,
		VStack,
		HStack,
		Grid,
		GridItem,
		Text,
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
	import FeeSummary from '$lib/patterns/FeeSummary.svelte';
	import { t } from '$lib/i18n';
	import { PRICING, TSHIRT_SIZES, BLOOD_GROUPS, ID_TYPES, resolveCategory, isFreeDistrict } from '$lib/config/event';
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
		gender: '' as '' | 'Male' | 'Female',
		is_from_narayanpur: false,
		is_international: false,
		first_name: '',
		last_name: '',
		email: '',
		date_of_birth: '',
		pincode: '',
		state: '',
		city: '',
		blood_group: '',
		emergency_contact_name: '',
		emergency_contact_number: '',
		id_type: '',
		govt_id: '',
		wants_tshirt: false,
		t_shirt_size: '',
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

	const free = $derived(isFreeDistrict(f.city, f.is_from_narayanpur));
	const category = $derived(f.city && f.gender ? resolveCategory(f.city, f.gender) : '');
	const fee = $derived(free ? 0 : PRICING.registrationFee);
	const total = $derived(fee + (f.wants_tshirt ? PRICING.tshirtFee : 0));
	const feeLines = $derived([
		{ label: $t('reg.fee_line'), amount: fee },
		...(f.wants_tshirt ? [{ label: $t('reg.tshirt_line'), amount: PRICING.tshirtFee }] : [])
	]);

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
		if (s === 2 && !f.gender) e.gender = $t('reg.gender_err');
		if (s === 3) {
			if (!f.first_name.trim()) e.first_name = $t('reg.name_err');
			if (!f.city.trim()) e.city = $t('reg.city_err');
			if (f.wants_tshirt && !f.t_shirt_size) e.t_shirt_size = $t('reg.tshirt_size_err');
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
				body: JSON.stringify(body)
			});
			if (!res.ok) throw new Error('register failed');
			const data = await res.json();
			const name = `${f.first_name} ${f.last_name}`.trim();

			if (data.amount === 0) {
				fetch('/api/send-confirmation', {
					method: 'POST',
					headers: { 'Content-Type': 'application/json' },
					body: JSON.stringify({ id: data.id, name, email: f.email, phone: f.mobile, category: data.race_category })
				});
				goto(`/register/success?id=${encodeURIComponent(data.id)}&kind=individual`);
				return;
			}

			order = await startPayment({
				kind: 'individual',
				id: data.id,
				amount: data.amount,
				name,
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

<Head title={$t('reg.title')} />

<Form {onsubmit} spacing="xl" label={$t('reg.title')}>
	<StepProgress current={step} total={TOTAL} label={$t('reg.step_label', { n: step, total: TOTAL })} />

	{#if step === 1}
		<VStack spacing="lg">
			<VStack spacing="2xs">
				<Text variant="title" as="h1">{$t('reg.phone_title')}</Text>
				<Text tone="muted">{$t('reg.phone_sub')}</Text>
			</VStack>
			<TextField
				label={$t('reg.phone_label')}
				type="tel"
				inputmode="numeric"
				autocomplete="tel-national"
				maxlength={15}
				prefix={f.is_international ? undefined : '+91'}
				bind:value={f.mobile}
				error={errors.mobile}
			/>
			<Checkbox bind:checked={f.is_international}>{$t('reg.international')}</Checkbox>
		</VStack>
	{:else if step === 2}
		<VStack spacing="lg">
			<Text variant="title" as="h1">{$t('reg.about_title')}</Text>
			<ChoiceGroup label={$t('reg.gender')} options={genderOptions} bind:value={f.gender} error={errors.gender} />
			<Checkbox bind:checked={f.is_from_narayanpur} hint={$t('reg.from_narayanpur_hint')}>
				{$t('reg.from_narayanpur')}
			</Checkbox>
		</VStack>
	{:else}
		<VStack spacing="xl">
			<VStack spacing="2xs">
				<Text variant="title" as="h1">{$t('reg.details_title')}</Text>
				<Text tone="muted">{$t('reg.details_sub')}</Text>
			</VStack>

			<Grid columns={{ base: 1, sm: 2 }} spacing="md">
				<TextField label={$t('reg.first_name')} autocomplete="given-name" bind:value={f.first_name} error={errors.first_name} />
				<TextField label={$t('reg.last_name')} autocomplete="family-name" optional bind:value={f.last_name} />
				<GridItem span={{ base: 1, sm: 2 }}>
					<TextField label={$t('reg.email')} type="email" autocomplete="email" optional bind:value={f.email} />
				</GridItem>
				<TextField label={$t('reg.dob')} optional type="date" autocomplete="bday" bind:value={f.date_of_birth} />
				<TextField
					label={$t('reg.pincode')}
					inputmode="numeric"
					autocomplete="postal-code"
					maxlength={6}
					hint={$t('reg.pincode_hint')}
					bind:value={f.pincode}
					onblur={lookupPincode}
					disabled={f.is_from_narayanpur}
				/>
				<TextField label={$t('reg.state')} bind:value={f.state} disabled={f.is_from_narayanpur} />
				<TextField label={$t('reg.city')} bind:value={f.city} disabled={f.is_from_narayanpur} error={errors.city} />
				<Picker label={$t('reg.blood_group')} options={bloodOptions} bind:value={f.blood_group} />
				<TextField label={$t('reg.emergency_name')} bind:value={f.emergency_contact_name} />
				<TextField label={$t('reg.emergency_phone')} type="tel" inputmode="numeric" maxlength={10} bind:value={f.emergency_contact_number} />
				<Picker label={$t('reg.id_type')} options={idOptions} bind:value={f.id_type} />
				<TextField label={$t('reg.govt_id')} bind:value={f.govt_id} />
			</Grid>

			{#if category}
				<Alert tone="success" title={$t('reg.category')}>{category}</Alert>
			{/if}

			<VStack spacing="sm">
				<Checkbox bind:checked={f.wants_tshirt}>
					{$t('reg.want_tshirt', { fee: formatRupees(PRICING.tshirtFee) })}
				</Checkbox>
				{#if f.wants_tshirt}
					<ChoiceGroup
						label={$t('reg.tshirt_size')}
						options={sizeOptions}
						bind:value={f.t_shirt_size}
						columns={5}
						size="sm"
						error={errors.t_shirt_size}
					/>
				{/if}
			</VStack>

			<FeeSummary lines={feeLines} {total} />

			<Checkbox bind:checked={f.terms} error={errors.terms}>{$t('reg.terms')}</Checkbox>
		</VStack>
	{/if}

	{#if formError}<Alert tone="danger" title={formError} />{/if}

	<HStack spacing="sm">
		{#if step > 1}
			<Button variant="secondary" size="lg" icon="chevron-left" onclick={back} disabled={submitting}>
				{$t('common.back')}
			</Button>
		{/if}
		<Button type="submit" size="lg" full loading={submitting}>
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
	</HStack>
</Form>

{#if order}<PaymentRedirect url={order.url} fields={order.fields} />{/if}
