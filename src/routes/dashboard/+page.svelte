<script lang="ts">
	import { onMount } from 'svelte';

	type Row = {
		identification_number: string;
		first_name: string;
		last_name: string | null;
		email: string | null;
		mobile: string;
		gender: string;
		date_of_birth: string | null;
		city: string | null;
		state: string | null;
		pincode: string | null;
		blood_group: string | null;
		race_category: string;
		t_shirt_size: string | null;
		wants_tshirt: boolean;
		is_from_narayanpur: boolean;
		amount: number;
		payment_status: string;
		created_at: string;
	};

	let password = $state('');
	let authed = $state(false);
	let loading = $state(false);
	let err = $state('');
	let rows = $state<Row[]>([]);
	let search = $state('');
	let statusFilter = $state('ALL');

	async function load(pw: string) {
		loading = true;
		err = '';
		try {
			const res = await fetch('/api/admin/registrations', { headers: { 'x-admin-password': pw } });
			if (res.status === 401) {
				err = 'Wrong password';
				sessionStorage.removeItem('mad-admin');
				authed = false;
				return;
			}
			if (!res.ok) throw new Error('Failed to load');
			const data = await res.json();
			rows = data.rows;
			authed = true;
			sessionStorage.setItem('mad-admin', pw);
		} catch (e) {
			err = (e as Error).message;
		} finally {
			loading = false;
		}
	}

	onMount(() => {
		const saved = sessionStorage.getItem('mad-admin');
		if (saved) {
			password = saved;
			load(saved);
		}
	});

	const money = (n: number) => '₹' + n.toLocaleString('en-IN');
	const fmtDate = (s: string) => new Date(s).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });

	const stats = $derived.by(() => {
		const total = rows.length;
		const by = (s: string) => rows.filter((r) => r.payment_status === s).length;
		const done = by('DONE');
		const revenue = rows.filter((r) => r.payment_status === 'DONE').reduce((a, r) => a + (r.amount || 0), 0);
		const tshirts = rows.filter((r) => r.wants_tshirt).length;
		const cats: Record<string, number> = {};
		for (const r of rows) cats[r.race_category] = (cats[r.race_category] || 0) + 1;
		return { total, done, pending: by('PENDING'), offline: by('OFFLINE'), failed: by('FAILED'), revenue, tshirts, cats };
	});

	const filtered = $derived(
		rows.filter((r) => {
			if (statusFilter !== 'ALL' && r.payment_status !== statusFilter) return false;
			if (!search.trim()) return true;
			const q = search.toLowerCase();
			return (
				`${r.first_name} ${r.last_name ?? ''}`.toLowerCase().includes(q) ||
				(r.mobile ?? '').includes(q) ||
				(r.email ?? '').toLowerCase().includes(q) ||
				r.identification_number.toLowerCase().includes(q)
			);
		})
	);

	function exportCsv() {
		const cols = [
			'identification_number', 'first_name', 'last_name', 'email', 'mobile', 'gender',
			'date_of_birth', 'city', 'state', 'pincode', 'blood_group', 'race_category',
			't_shirt_size', 'wants_tshirt', 'amount', 'payment_status', 'created_at'
		] as const;
		const esc = (v: unknown) => `"${String(v ?? '').replace(/"/g, '""')}"`;
		const csv = [cols.join(',')]
			.concat(rows.map((r) => cols.map((c) => esc((r as Record<string, unknown>)[c])).join(',')))
			.join('\n');
		const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
		const a = document.createElement('a');
		a.href = url;
		a.download = `abujhmad-registrations-${new Date().toISOString().slice(0, 10)}.csv`;
		a.click();
		URL.revokeObjectURL(url);
	}

	const statusColor: Record<string, string> = {
		DONE: 'bg-green-500/20 text-green-300',
		PENDING: 'bg-amber-500/20 text-amber-300',
		OFFLINE: 'bg-sky-500/20 text-sky-300',
		FAILED: 'bg-red-500/20 text-red-300'
	};
</script>

<svelte:head><title>Dashboard — AbujhMAD Marathon 2027</title><meta name="robots" content="noindex" /></svelte:head>

<div class="min-h-dvh bg-neutral-950 text-neutral-100">
	{#if !authed}
		<div class="flex min-h-dvh items-center justify-center p-4">
			<form
				class="w-full max-w-sm space-y-4 rounded-2xl border border-neutral-800 bg-neutral-900 p-6"
				onsubmit={(e) => {
					e.preventDefault();
					load(password);
				}}
			>
				<h1 class="text-xl font-bold">AbujhMAD Admin</h1>
				<p class="text-sm text-neutral-400">Enter the admin password to view registrations.</p>
				<input
					type="password"
					bind:value={password}
					placeholder="Admin password"
					class="w-full rounded-lg border border-neutral-700 bg-neutral-800 px-4 py-3 outline-none focus:border-emerald-500"
				/>
				{#if err}<p class="text-sm text-red-400">{err}</p>{/if}
				<button
					class="w-full rounded-lg bg-emerald-600 px-4 py-3 font-semibold hover:bg-emerald-500 disabled:opacity-50"
					disabled={loading}
				>
					{loading ? 'Checking…' : 'Open dashboard'}
				</button>
			</form>
		</div>
	{:else}
		<div class="mx-auto max-w-7xl p-4 sm:p-6">
			<!-- header -->
			<div class="flex flex-wrap items-center justify-between gap-3">
				<h1 class="text-2xl font-black">Registrations</h1>
				<div class="flex gap-2">
					<button class="rounded-lg border border-neutral-700 px-3 py-2 text-sm hover:bg-neutral-800" onclick={() => load(password)}>↻ Refresh</button>
					<button class="rounded-lg bg-emerald-600 px-3 py-2 text-sm font-semibold hover:bg-emerald-500" onclick={exportCsv}>⭳ Export CSV</button>
					<button class="rounded-lg border border-neutral-700 px-3 py-2 text-sm hover:bg-neutral-800" onclick={() => { authed = false; sessionStorage.removeItem('mad-admin'); }}>Log out</button>
				</div>
			</div>

			<!-- stat cards -->
			<div class="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
				{#each [{ l: 'Total', v: stats.total }, { l: 'Confirmed', v: stats.done }, { l: 'Pending', v: stats.pending }, { l: 'Free (local)', v: stats.offline }, { l: 'T-shirts', v: stats.tshirts }, { l: 'Revenue', v: money(stats.revenue) }] as s (s.l)}
					<div class="rounded-xl border border-neutral-800 bg-neutral-900 p-4">
						<div class="text-2xl font-black text-emerald-400">{s.v}</div>
						<div class="mt-1 text-xs text-neutral-400 uppercase tracking-wide">{s.l}</div>
					</div>
				{/each}
			</div>

			<!-- category breakdown -->
			<div class="mt-3 flex flex-wrap gap-2">
				{#each Object.entries(stats.cats) as [cat, n] (cat)}
					<span class="rounded-full border border-neutral-800 bg-neutral-900 px-3 py-1 text-xs">{cat}: <b class="text-emerald-400">{n}</b></span>
				{/each}
			</div>

			<!-- filters -->
			<div class="mt-5 flex flex-wrap gap-3">
				<input bind:value={search} placeholder="Search name / mobile / email / ID" class="flex-1 min-w-48 rounded-lg border border-neutral-700 bg-neutral-900 px-4 py-2 text-sm outline-none focus:border-emerald-500" />
				<select bind:value={statusFilter} class="rounded-lg border border-neutral-700 bg-neutral-900 px-3 py-2 text-sm">
					<option value="ALL">All statuses</option>
					<option value="DONE">Confirmed (DONE)</option>
					<option value="PENDING">Pending</option>
					<option value="OFFLINE">Free (OFFLINE)</option>
					<option value="FAILED">Failed</option>
				</select>
			</div>
			<p class="mt-2 text-sm text-neutral-400">Showing {filtered.length} of {rows.length}</p>

			<!-- table -->
			<div class="mt-2 overflow-x-auto rounded-xl border border-neutral-800">
				<table class="w-full min-w-[900px] text-left text-sm">
					<thead class="bg-neutral-900 text-neutral-400">
						<tr>
							{#each ['ID', 'Name', 'Mobile', 'Email', 'Gender', 'DOB', 'City', 'Category', 'T-shirt', 'Amount', 'Status', 'Registered'] as h (h)}
								<th class="whitespace-nowrap px-3 py-2 font-medium">{h}</th>
							{/each}
						</tr>
					</thead>
					<tbody>
						{#each filtered as r (r.identification_number)}
							<tr class="border-t border-neutral-800 hover:bg-neutral-900/50">
								<td class="whitespace-nowrap px-3 py-2 font-mono font-semibold text-emerald-400">{r.identification_number}</td>
								<td class="whitespace-nowrap px-3 py-2">{r.first_name} {r.last_name ?? ''}</td>
								<td class="whitespace-nowrap px-3 py-2">{r.mobile}</td>
								<td class="whitespace-nowrap px-3 py-2 text-neutral-400">{r.email ?? '—'}</td>
								<td class="px-3 py-2">{r.gender}</td>
								<td class="whitespace-nowrap px-3 py-2 text-neutral-400">{r.date_of_birth ?? '—'}</td>
								<td class="whitespace-nowrap px-3 py-2">{r.city ?? '—'}</td>
								<td class="whitespace-nowrap px-3 py-2">{r.race_category}</td>
								<td class="px-3 py-2">{r.wants_tshirt ? r.t_shirt_size || '✓' : '—'}</td>
								<td class="whitespace-nowrap px-3 py-2">{money(r.amount)}</td>
								<td class="px-3 py-2"><span class="rounded-full px-2 py-0.5 text-xs font-semibold {statusColor[r.payment_status] ?? 'bg-neutral-700'}">{r.payment_status}</span></td>
								<td class="whitespace-nowrap px-3 py-2 text-neutral-400">{fmtDate(r.created_at)}</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
		</div>
	{/if}
</div>
