<script lang="ts">
	import { goto } from '$app/navigation';
	import RegBar from '$lib/components/RegBar.svelte';
	import { t } from '$lib/i18n';
	import { EVENT, PRICING } from '$lib/config/event';
	import { startPayment } from '$lib/pay';

	let f = $state({ team_name: '', mobile: '', email: '', wants_tshirt: false, terms: false });
	let submitting = $state(false);
	let errorMsg = $state('');

	const total = $derived(PRICING.registrationFee * 4 + (f.wants_tshirt ? PRICING.teamTshirtFee : 0));

	async function submit() {
		errorMsg = '';
		if (!f.team_name || !/^[6-9]\d{9}$/.test(f.mobile)) {
			errorMsg = $t('reg.phone_err');
			return;
		}
		if (!f.terms) {
			errorMsg = $t('reg.terms');
			return;
		}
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
			await startPayment({
				kind: 'team',
				id: data.id,
				amount: data.amount,
				name: f.team_name,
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

<svelte:head><title>Team Registration — {EVENT.name} {EVENT.year}</title></svelte:head>

<RegBar />

<div class="mx-auto max-w-xl px-4 py-8">
	<div class="mb-6 flex items-center justify-between text-sm text-mad-sand/60">
		<span>{$t('reg.team')} · 4 {$t('reg.individual').toLowerCase()}</span>
		<a href="/register" class="hover:text-mad-mint">✕</a>
	</div>

	<h2 class="font-display text-2xl font-black text-mad-sand">{$t('reg.team')}</h2>

	<div class="mt-6 space-y-4">
		<div>
			<label class="mad-label" for="tn">{$t('reg.team_name')}</label>
			<input id="tn" class="mad-input" bind:value={f.team_name} />
		</div>
		<div>
			<label class="mad-label" for="tm">{$t('reg.phone_label')}</label>
			<input id="tm" class="mad-input" type="tel" inputmode="numeric" maxlength="10" bind:value={f.mobile} placeholder="9876543210" />
		</div>
		<div>
			<label class="mad-label" for="te">{$t('reg.email')}</label>
			<input id="te" class="mad-input" type="email" bind:value={f.email} />
		</div>
	</div>

	<div class="mad-card mt-4 p-4">
		<label class="flex items-center gap-3 text-mad-sand">
			<input type="checkbox" class="h-5 w-5" bind:checked={f.wants_tshirt} />
			{$t('reg.team_tshirt')}
		</label>
	</div>

	<div class="mad-card mt-4 flex items-center justify-between p-4">
		<span class="font-semibold text-mad-sand">{$t('reg.total')}</span>
		<span class="font-display text-2xl font-black text-mad-mint">₹{total}</span>
	</div>

	<label class="mt-4 flex items-start gap-3 text-sm text-mad-sand/80">
		<input type="checkbox" class="mt-1 h-5 w-5" bind:checked={f.terms} />
		{$t('reg.terms')}
	</label>

	{#if errorMsg}
		<p class="mt-4 rounded-xl bg-mad-red/20 px-4 py-3 text-sm text-mad-red-bright">{errorMsg}</p>
	{/if}

	<button class="btn-primary mt-8 w-full" onclick={submit} disabled={submitting}>
		{submitting ? $t('common.loading') : $t('reg.pay')}
	</button>
</div>
