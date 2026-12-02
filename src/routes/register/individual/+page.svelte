<script lang="ts">
	import { goto } from '$app/navigation';
	import RegBar from '$lib/components/RegBar.svelte';
	import { t } from '$lib/i18n';
	import {
		EVENT,
		PRICING,
		TSHIRT_SIZES,
		BLOOD_GROUPS,
		ID_TYPES,
		resolveCategory,
		isFreeDistrict
	} from '$lib/config/event';
	import { startPayment } from '$lib/pay';

	const TOTAL = 3;
	let step = $state(1);
	let submitting = $state(false);
	let errorMsg = $state('');

	// form state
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

	// Narayanpur checkbox auto-fills location
	$effect(() => {
		if (f.is_from_narayanpur) {
			f.city = 'Narayanpur';
			f.state = 'Chhattisgarh';
			f.pincode = f.pincode || '494661';
		}
	});

	const free = $derived(isFreeDistrict(f.city, f.is_from_narayanpur));
	const category = $derived(
		f.city && f.gender ? resolveCategory(f.city, f.gender) : ''
	);
	const total = $derived(
		(free ? 0 : PRICING.registrationFee) + (f.wants_tshirt ? PRICING.tshirtFee : 0)
	);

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
			/* ignore */
		}
	}

	function validStep(): boolean {
		errorMsg = '';
		if (step === 1) {
			if (f.is_international ? f.mobile.length < 7 : !/^[6-9]\d{9}$/.test(f.mobile)) {
				errorMsg = $t('reg.phone_err');
				return false;
			}
		}
		if (step === 2) {
			if (!f.gender) {
				errorMsg = $t('reg.gender') + ' — ' + $t('common.required');
				return false;
			}
		}
		if (step === 3) {
			if (!f.first_name || !f.city) {
				errorMsg = $t('common.required');
				return false;
			}
		}
		return true;
	}

	function next() {
		if (validStep()) step = Math.min(TOTAL, step + 1);
	}
	function back() {
		errorMsg = '';
		step = Math.max(1, step - 1);
	}

	async function submit() {
		if (!f.terms) {
			errorMsg = $t('reg.terms');
			return;
		}
		if (!validStep()) return;
		submitting = true;
		errorMsg = '';
		try {
			const res = await fetch('/api/register', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					first_name: f.first_name,
					last_name: f.last_name,
					email: f.email,
					mobile: f.mobile,
					gender: f.gender,
					date_of_birth: f.date_of_birth,
					pincode: f.pincode,
					state: f.state,
					city: f.city,
					blood_group: f.blood_group,
					emergency_contact_name: f.emergency_contact_name,
					emergency_contact_number: f.emergency_contact_number,
					id_type: f.id_type,
					govt_id: f.govt_id,
					wants_tshirt: f.wants_tshirt,
					t_shirt_size: f.t_shirt_size,
					is_from_narayanpur: f.is_from_narayanpur,
					is_international: f.is_international
				})
			});
			if (!res.ok) throw new Error('register failed');
			const data = await res.json();

			if (data.amount === 0) {
				// free path — confirm & finish, no gateway
				fetch('/api/send-confirmation', {
					method: 'POST',
					headers: { 'Content-Type': 'application/json' },
					body: JSON.stringify({
						id: data.id,
						name: `${f.first_name} ${f.last_name}`.trim(),
						email: f.email,
						phone: f.mobile,
						category: data.race_category
					})
				});
				goto(`/register/success?id=${encodeURIComponent(data.id)}&kind=individual`);
				return;
			}

			await startPayment({
				kind: 'individual',
				id: data.id,
				amount: data.amount,
				name: `${f.first_name} ${f.last_name}`.trim(),
				email: f.email,
				phone: f.mobile
			});
		} catch (e) {
			console.error(e);
			errorMsg = 'Something went wrong. Please try again.';
			submitting = false;
		}
	}
</script>

<svelte:head><title>Register — {EVENT.name} {EVENT.year}</title></svelte:head>

<RegBar />

<div class="mx-auto max-w-xl px-4 py-6">
	<!-- progress -->
	<div class="mb-6">
		<div class="mb-2 flex items-center justify-between text-sm text-mad-sand/60">
			<span>{$t('reg.step')} {step} {$t('reg.of')} {TOTAL}</span>
			<a href="/register" class="hover:text-mad-mint">✕</a>
		</div>
		<div class="h-2 w-full overflow-hidden rounded-full bg-mad-line">
			<div
				class="h-full rounded-full bg-mad-mint transition-all"
				style="width: {(step / TOTAL) * 100}%"
			></div>
		</div>
	</div>

	{#if step === 1}
		<h2 class="font-display text-2xl font-black text-mad-sand">{$t('reg.phone_title')}</h2>
		<p class="mt-1 text-mad-sand/70">{$t('reg.phone_sub')}</p>
		<div class="mt-6">
			<label class="mad-label" for="mobile">{$t('reg.phone_label')}</label>
			<input
				id="mobile"
				class="mad-input"
				type="tel"
				inputmode="numeric"
				maxlength="15"
				bind:value={f.mobile}
				placeholder="9876543210"
			/>
		</div>
		<label class="mt-4 flex items-center gap-3 text-mad-sand/80">
			<input type="checkbox" class="h-5 w-5" bind:checked={f.is_international} />
			{$t('reg.international')}
		</label>
	{:else if step === 2}
		<h2 class="font-display text-2xl font-black text-mad-sand">{$t('reg.details_title')}</h2>
		<div class="mt-6">
			<span class="mad-label">{$t('reg.gender')}</span>
			<div class="grid grid-cols-2 gap-3">
				<button type="button" class="mad-choice" data-selected={f.gender === 'Male'} onclick={() => (f.gender = 'Male')}>
					👨 {$t('reg.male')}
				</button>
				<button type="button" class="mad-choice" data-selected={f.gender === 'Female'} onclick={() => (f.gender = 'Female')}>
					👩 {$t('reg.female')}
				</button>
			</div>
		</div>
		<label class="mt-5 flex items-center gap-3 text-mad-sand/80">
			<input type="checkbox" class="h-5 w-5" bind:checked={f.is_from_narayanpur} />
			{$t('reg.from_narayanpur')}
		</label>
		{#if f.is_from_narayanpur}
			<p class="mt-2 rounded-xl bg-mad-mint/10 p-3 text-sm text-mad-mint">
				✓ {$t('reg.free')} — Narayanpur
			</p>
		{/if}
	{:else if step === 3}
		<h2 class="font-display text-2xl font-black text-mad-sand">{$t('reg.details_title')}</h2>
		<div class="mt-5 grid gap-4 sm:grid-cols-2">
			<div>
				<label class="mad-label" for="fn">{$t('reg.first_name')}</label>
				<input id="fn" class="mad-input" bind:value={f.first_name} />
			</div>
			<div>
				<label class="mad-label" for="ln">{$t('reg.last_name')}</label>
				<input id="ln" class="mad-input" bind:value={f.last_name} />
			</div>
			<div class="sm:col-span-2">
				<label class="mad-label" for="em">{$t('reg.email')}</label>
				<input id="em" class="mad-input" type="email" bind:value={f.email} />
			</div>
			<div>
				<label class="mad-label" for="dob">{$t('reg.dob')}</label>
				<input id="dob" class="mad-input" type="date" bind:value={f.date_of_birth} />
			</div>
			<div>
				<label class="mad-label" for="pin">{$t('reg.pincode')}</label>
				<input
					id="pin"
					class="mad-input"
					inputmode="numeric"
					maxlength="6"
					bind:value={f.pincode}
					onblur={lookupPincode}
					disabled={f.is_from_narayanpur}
				/>
			</div>
			<div>
				<label class="mad-label" for="st">{$t('reg.state')}</label>
				<input id="st" class="mad-input" bind:value={f.state} disabled={f.is_from_narayanpur} />
			</div>
			<div>
				<label class="mad-label" for="ci">{$t('reg.city')}</label>
				<input id="ci" class="mad-input" bind:value={f.city} disabled={f.is_from_narayanpur} />
			</div>
			<div>
				<label class="mad-label" for="bg">{$t('reg.blood_group')}</label>
				<select id="bg" class="mad-input" bind:value={f.blood_group}>
					<option value="">—</option>
					{#each BLOOD_GROUPS as bg (bg)}<option value={bg}>{bg}</option>{/each}
				</select>
			</div>
			<div>
				<label class="mad-label" for="ecn">{$t('reg.emergency_name')}</label>
				<input id="ecn" class="mad-input" bind:value={f.emergency_contact_name} />
			</div>
			<div>
				<label class="mad-label" for="ecp">{$t('reg.emergency_phone')}</label>
				<input id="ecp" class="mad-input" inputmode="numeric" maxlength="10" bind:value={f.emergency_contact_number} />
			</div>
			<div>
				<label class="mad-label" for="idt">{$t('reg.id_type')}</label>
				<select id="idt" class="mad-input" bind:value={f.id_type}>
					<option value="">—</option>
					{#each ID_TYPES as it (it.value)}<option value={it.value}>{it.label}</option>{/each}
				</select>
			</div>
			<div>
				<label class="mad-label" for="gid">{$t('reg.govt_id')}</label>
				<input id="gid" class="mad-input" bind:value={f.govt_id} />
			</div>
		</div>

		{#if category}
			<div class="mad-card mt-5 p-4">
				<div class="text-sm text-mad-sand/60">{$t('reg.category')}</div>
				<div class="mt-1 font-bold text-mad-mint">{category}</div>
			</div>
		{/if}

		<!-- T-shirt add-on -->
		<div class="mad-card mt-4 p-4">
			<label class="flex items-center gap-3 text-mad-sand">
				<input type="checkbox" class="h-5 w-5" bind:checked={f.wants_tshirt} />
				{$t('reg.want_tshirt')} (+₹{PRICING.tshirtFee})
			</label>
			{#if f.wants_tshirt}
				<div class="mt-3 flex flex-wrap gap-2">
					{#each TSHIRT_SIZES as sz (sz)}
						<button
							type="button"
							class="mad-choice !px-4 !py-2"
							data-selected={f.t_shirt_size === sz}
							onclick={() => (f.t_shirt_size = sz)}
						>
							{sz}
						</button>
					{/each}
				</div>
			{/if}
		</div>

		<!-- total + terms -->
		<div class="mad-card mt-4 flex items-center justify-between p-4">
			<span class="font-semibold text-mad-sand">{$t('reg.total')}</span>
			<span class="font-display text-2xl font-black text-mad-mint">
				{total === 0 ? $t('reg.free') : `₹${total}`}
			</span>
		</div>
		<label class="mt-4 flex items-start gap-3 text-sm text-mad-sand/80">
			<input type="checkbox" class="mt-1 h-5 w-5" bind:checked={f.terms} />
			{$t('reg.terms')}
		</label>
	{/if}

	{#if errorMsg}
		<p class="mt-4 rounded-xl bg-mad-red/20 px-4 py-3 text-sm text-mad-red-bright">{errorMsg}</p>
	{/if}

	<!-- nav buttons -->
	<div class="mt-8 flex gap-3">
		{#if step > 1}
			<button class="btn-outline flex-1" onclick={back} disabled={submitting}>{$t('common.back')}</button>
		{/if}
		{#if step < TOTAL}
			<button class="btn-primary flex-1" onclick={next}>{$t('common.next')}</button>
		{:else}
			<button class="btn-primary flex-1" onclick={submit} disabled={submitting}>
				{submitting ? $t('common.loading') : total === 0 ? $t('reg.pay_free') : $t('reg.pay')}
			</button>
		{/if}
	</div>
</div>
