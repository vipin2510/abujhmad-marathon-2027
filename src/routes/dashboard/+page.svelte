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
	let timeGran = $state<'hour' | 'day' | 'week'>('day');
	let barW = $state(36);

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
			rows = (await res.json()).rows;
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
	const dayKey = (s: string) => new Date(s).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' });

	// Only confirmed registrations are shown — PENDING/FAILED (abandoned payments)
	// are hidden so the dashboard reflects people who actually registered.
	const shown = $derived(
		rows.filter((r) => r.payment_status === 'DONE' || r.payment_status === 'OFFLINE')
	);
	const incomplete = $derived(rows.length - shown.length);

	function tally(getKey: (r: Row) => string | null | undefined) {
		const m = new Map<string, number>();
		for (const r of shown) {
			const k = getKey(r);
			if (k == null || k === '') continue;
			m.set(k, (m.get(k) ?? 0) + 1);
		}
		return [...m.entries()].sort((a, b) => b[1] - a[1]);
	}

	const a = $derived.by(() => {
		const total = shown.length;
		const done = shown.filter((r) => r.payment_status === 'DONE').length; // paid
		const offline = shown.filter((r) => r.payment_status === 'OFFLINE').length; // free
		const revenue = shown.filter((r) => r.payment_status === 'DONE').reduce((x, r) => x + (r.amount || 0), 0);
		const tshirtYes = shown.filter((r) => r.wants_tshirt).length;
		const tshirtRevenue = shown.filter((r) => r.wants_tshirt && r.payment_status === 'DONE').length * 220;
		return {
			total, done, offline, revenue, tshirtYes, tshirtNo: total - tshirtYes, tshirtRevenue,
			sizes: tally((r) => (r.wants_tshirt ? r.t_shirt_size : null)),
			cats: tally((r) => r.race_category),
			gender: tally((r) => r.gender),
			cities: tally((r) => r.city).slice(0, 8)
		};
	});

	const filtered = $derived(
		shown.filter((r) => {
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
		const cols = ['identification_number','first_name','last_name','email','mobile','gender','date_of_birth','city','state','pincode','blood_group','race_category','t_shirt_size','wants_tshirt','amount','payment_status','created_at'] as const;
		const esc = (v: unknown) => `"${String(v ?? '').replace(/"/g, '""')}"`;
		const csv = [cols.join(',')].concat(shown.map((r) => cols.map((c) => esc((r as Record<string, unknown>)[c])).join(','))).join('\n');
		const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
		const el = document.createElement('a');
		el.href = url;
		el.download = `abujhmad-registrations-${new Date().toISOString().slice(0, 10)}.csv`;
		el.click();
		URL.revokeObjectURL(url);
	}

	const statusColor: Record<string, string> = {
		DONE: 'bg-emerald-500/20 text-emerald-300',
		PENDING: 'bg-amber-500/20 text-amber-300',
		OFFLINE: 'bg-sky-500/20 text-sky-300',
		FAILED: 'bg-red-500/20 text-red-300'
	};
	const PIE = [
		{ k: 'DONE', label: 'Paid', color: '#10b981' },
		{ k: 'OFFLINE', label: 'Free (Narayanpur)', color: '#0ea5e9' }
	];
	const barColors = ['#10b981', '#0ea5e9', '#a78bfa', '#f59e0b', '#ef4444', '#ec4899', '#14b8a6', '#eab308'];

	// conic-gradient string for the status donut
	const pieGradient = $derived.by(() => {
		const segs = PIE.map((p) => ({ ...p, v: a[p.k.toLowerCase() as 'done' | 'offline'] }));
		const tot = segs.reduce((s, x) => s + x.v, 0) || 1;
		let acc = 0;
		const stops: string[] = [];
		for (const s of segs) {
			const start = (acc / tot) * 360;
			acc += s.v;
			const end = (acc / tot) * 360;
			stops.push(`${s.color} ${start}deg ${end}deg`);
		}
		return `conic-gradient(${stops.join(',')})`;
	});
	// Interactive registration-vs-time series (bucketed by hour/day/week).
	function bucketLabel(iso: string, gran: 'hour' | 'day' | 'week'): string {
		const d = new Date(iso);
		if (gran === 'hour')
			return d.toLocaleString('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', hour12: false }) + 'h';
		if (gran === 'week') {
			const s = new Date(d);
			s.setDate(s.getDate() - ((s.getDay() + 6) % 7)); // Monday
			return s.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' });
		}
		return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' });
	}
	const series = $derived.by(() => {
		const m = new Map<string, number>();
		for (const r of [...shown].sort((x, y) => x.created_at.localeCompare(y.created_at))) {
			const k = bucketLabel(r.created_at, timeGran);
			m.set(k, (m.get(k) ?? 0) + 1);
		}
		let cum = 0;
		return [...m.entries()].map(([label, n]) => ({ label, n, cum: (cum += n) }));
	});
	const sMaxN = $derived(Math.max(1, ...series.map((s) => s.n)));
	const sMaxCum = $derived(Math.max(1, ...series.map((s) => s.cum)));
	const labelStep = $derived(Math.max(1, Math.round(52 / barW)));
	const CH = 200;
</script>

<svelte:head><title>Dashboard — AbujhMAD Marathon 2027</title><meta name="robots" content="noindex" /></svelte:head>

<div class="min-h-dvh bg-neutral-950 text-neutral-100">
	{#if !authed}
		<div class="flex min-h-dvh items-center justify-center p-4">
			<form class="w-full max-w-sm space-y-4 rounded-2xl border border-neutral-800 bg-neutral-900 p-6" onsubmit={(e) => { e.preventDefault(); load(password); }}>
				<h1 class="text-xl font-bold">AbujhMAD Admin</h1>
				<p class="text-sm text-neutral-400">Enter the admin password to view registrations.</p>
				<input type="password" bind:value={password} placeholder="Admin password" class="w-full rounded-lg border border-neutral-700 bg-neutral-800 px-4 py-3 outline-none focus:border-emerald-500" />
				{#if err}<p class="text-sm text-red-400">{err}</p>{/if}
				<button class="w-full rounded-lg bg-emerald-600 px-4 py-3 font-semibold hover:bg-emerald-500 disabled:opacity-50" disabled={loading}>{loading ? 'Checking…' : 'Open dashboard'}</button>
			</form>
		</div>
	{:else}
		<div class="mx-auto max-w-7xl p-4 sm:p-6">
			<div class="flex flex-wrap items-center justify-between gap-3">
				<h1 class="text-2xl font-black">AbujhMAD Dashboard</h1>
				<div class="flex gap-2">
					<button class="rounded-lg border border-neutral-700 px-3 py-2 text-sm hover:bg-neutral-800" onclick={() => load(password)}>↻ Refresh</button>
					<button class="rounded-lg bg-emerald-600 px-3 py-2 text-sm font-semibold hover:bg-emerald-500" onclick={exportCsv}>⭳ Export CSV</button>
					<button class="rounded-lg border border-neutral-700 px-3 py-2 text-sm hover:bg-neutral-800" onclick={() => { authed = false; sessionStorage.removeItem('mad-admin'); }}>Log out</button>
				</div>
			</div>

			<!-- stat cards (confirmed registrations only) -->
			<div class="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
				{#each [{ l: 'Registered', v: a.total }, { l: 'Paid', v: a.done }, { l: 'Free', v: a.offline }, { l: 'T-shirts', v: a.tshirtYes }, { l: 'Revenue', v: money(a.revenue) }, { l: 'T-shirt ₹', v: money(a.tshirtRevenue) }] as s (s.l)}
					<div class="rounded-xl border border-neutral-800 bg-neutral-900 p-4" title="{s.l}: {s.v}">
						<div class="text-2xl font-black text-emerald-400">{s.v}</div>
						<div class="mt-1 text-xs tracking-wide text-neutral-400 uppercase">{s.l}</div>
					</div>
				{/each}
			</div>
			{#if incomplete > 0}
				<p class="mt-2 text-xs text-neutral-500">{incomplete} incomplete payment{incomplete > 1 ? 's' : ''} (started but not completed — not counted as registered)</p>
			{/if}

			<!-- charts -->
			<div class="mt-5 grid gap-4 lg:grid-cols-3">
				<!-- payment status donut -->
				<div class="rounded-xl border border-neutral-800 bg-neutral-900 p-4">
					<h3 class="mb-3 text-sm font-semibold text-neutral-300">Paid vs Free</h3>
					<div class="flex items-center gap-4">
						<div class="relative size-28 shrink-0 rounded-full" style="background:{pieGradient}" title="Paid {a.done} · Free {a.offline}">
							<div class="absolute inset-[18%] flex flex-col items-center justify-center rounded-full bg-neutral-900">
								<span class="text-lg font-black">{a.total}</span>
								<span class="text-[10px] text-neutral-400">registered</span>
							</div>
						</div>
						<div class="space-y-1 text-sm">
							{#each PIE as p (p.k)}
								<div class="flex items-center gap-2" title="{p.label}: {a[p.k.toLowerCase() as 'done' | 'offline']}">
									<span class="size-3 rounded-sm" style="background:{p.color}"></span>
									<span class="text-neutral-300">{p.label}</span>
									<b class="ml-auto">{a[p.k.toLowerCase() as 'done' | 'offline']}</b>
								</div>
							{/each}
						</div>
					</div>
				</div>

				<!-- free vs paid vs tshirt -->
				<div class="rounded-xl border border-neutral-800 bg-neutral-900 p-4">
					<h3 class="mb-3 text-sm font-semibold text-neutral-300">T-shirts & free vs paid</h3>
					{#snippet bar2(label: string, yes: number, no: number, yesLabel: string, noLabel: string)}
						{@const tot = yes + no || 1}
						<div class="mb-3">
							<div class="mb-1 flex justify-between text-xs text-neutral-400"><span>{label}</span></div>
							<div class="flex h-6 overflow-hidden rounded-md">
								<div class="flex items-center justify-center bg-emerald-500 text-xs font-semibold text-emerald-950" style="width:{(yes / tot) * 100}%" title="{yesLabel}: {yes}">{yes}</div>
								<div class="flex items-center justify-center bg-neutral-700 text-xs" style="width:{(no / tot) * 100}%" title="{noLabel}: {no}">{no}</div>
							</div>
							<div class="mt-1 flex justify-between text-[11px] text-neutral-500"><span>{yesLabel}</span><span>{noLabel}</span></div>
						</div>
					{/snippet}
					{@render bar2('T-shirt purchased', a.tshirtYes, a.tshirtNo, 'Wants T-shirt', 'No T-shirt')}
					{@render bar2('Free vs paid', a.done, a.offline, 'Paid', 'Free (Narayanpur)')}
				</div>

				<!-- gender -->
				<div class="rounded-xl border border-neutral-800 bg-neutral-900 p-4">
					<h3 class="mb-3 text-sm font-semibold text-neutral-300">Gender</h3>
					<div class="space-y-2">
						{#each a.gender as [g, n], i (g)}
							{@const max = Math.max(1, ...a.gender.map(([, v]) => v))}
							<div title="{g}: {n}">
								<div class="mb-0.5 flex justify-between text-xs"><span class="text-neutral-300">{g}</span><b>{n}</b></div>
								<div class="h-3 overflow-hidden rounded bg-neutral-800"><div class="h-full rounded" style="width:{(n / max) * 100}%;background:{barColors[i % barColors.length]}"></div></div>
							</div>
						{/each}
					</div>
				</div>
			</div>

			<div class="mt-4 grid gap-4 lg:grid-cols-2">
				<!-- category bars -->
				<div class="rounded-xl border border-neutral-800 bg-neutral-900 p-4">
					<h3 class="mb-3 text-sm font-semibold text-neutral-300">By race category</h3>
					<div class="space-y-2">
						{#each a.cats as [cat, n], i (cat)}
							{@const max = Math.max(1, ...a.cats.map(([, v]) => v))}
							<div>
								<div class="mb-0.5 flex justify-between text-xs"><span class="text-neutral-300">{cat}</span><b>{n}</b></div>
								<div class="h-3 overflow-hidden rounded bg-neutral-800"><div class="h-full rounded" style="width:{(n / max) * 100}%;background:{barColors[i % barColors.length]}"></div></div>
							</div>
						{/each}
					</div>
				</div>

				<!-- t-shirt sizes + top cities -->
				<div class="rounded-xl border border-neutral-800 bg-neutral-900 p-4">
					<h3 class="mb-3 text-sm font-semibold text-neutral-300">T-shirt sizes</h3>
					<div class="mb-4 grid grid-cols-5 gap-2 text-center">
						{#each ['S', 'M', 'L', 'XL', 'XXL'] as sz (sz)}
							{@const n = a.sizes.find(([s]) => s === sz)?.[1] ?? 0}
							<div class="rounded-lg bg-neutral-800 py-2" title="Size {sz}: {n}">
								<div class="text-lg font-black text-emerald-400">{n}</div>
								<div class="text-[11px] text-neutral-400">{sz}</div>
							</div>
						{/each}
					</div>
					<h3 class="mb-2 text-sm font-semibold text-neutral-300">Top cities / districts</h3>
					<div class="space-y-1.5">
						{#each a.cities as [city, n] (city)}
							{@const max = Math.max(1, ...a.cities.map(([, v]) => v))}
							<div class="flex items-center gap-2 text-xs" title="{city}: {n}">
								<span class="w-28 shrink-0 truncate text-neutral-300">{city}</span>
								<div class="h-2.5 flex-1 overflow-hidden rounded bg-neutral-800"><div class="h-full rounded bg-sky-500" style="width:{(n / max) * 100}%"></div></div>
								<b class="w-6 text-right">{n}</b>
							</div>
						{/each}
					</div>
				</div>
			</div>

			<!-- registrations vs time (zoomable + scrollable) -->
			<div class="mt-4 rounded-xl border border-neutral-800 bg-neutral-900 p-4">
				<div class="mb-3 flex flex-wrap items-center justify-between gap-2">
					<h3 class="text-sm font-semibold text-neutral-300">Registrations over time</h3>
					<div class="flex items-center gap-2 text-xs">
						<div class="flex overflow-hidden rounded-lg border border-neutral-700">
							{#each ['hour', 'day', 'week'] as g (g)}
								<button class="px-2.5 py-1 capitalize {timeGran === g ? 'bg-emerald-600 text-white' : 'text-neutral-300 hover:bg-neutral-800'}" onclick={() => (timeGran = g as 'hour' | 'day' | 'week')}>{g}</button>
							{/each}
						</div>
						<span class="text-neutral-500">zoom</span>
						<button class="rounded border border-neutral-700 px-2 py-1 hover:bg-neutral-800" onclick={() => (barW = Math.max(12, barW - 8))} aria-label="zoom out">−</button>
						<button class="rounded border border-neutral-700 px-2 py-1 hover:bg-neutral-800" onclick={() => (barW = Math.min(96, barW + 8))} aria-label="zoom in">+</button>
					</div>
				</div>
				<div class="overflow-x-auto">
					<svg width={Math.max(series.length * barW, 300)} height={CH + 30} class="block">
						{#each series as s, i (s.label)}
							{@const bh = (s.n / sMaxN) * CH}
							<rect x={i * barW + 3} y={CH - bh} width={Math.max(2, barW - 6)} height={bh} rx="2" fill="#10b981" opacity="0.85">
								<title>{s.label}: {s.n} new · total {s.cum}</title>
							</rect>
							{#if i % labelStep === 0}
								<text x={i * barW + barW / 2} y={CH + 16} text-anchor="middle" font-size="9" fill="#9ca3af">{s.label}</text>
							{/if}
						{/each}
						<polyline fill="none" stroke="#0ea5e9" stroke-width="2" points={series.map((s, i) => `${i * barW + barW / 2},${CH - (s.cum / sMaxCum) * CH}`).join(' ')} />
						{#each series as s, i (s.label)}
							<circle cx={i * barW + barW / 2} cy={CH - (s.cum / sMaxCum) * CH} r="2.5" fill="#0ea5e9"><title>{s.label}: total {s.cum}</title></circle>
						{/each}
					</svg>
				</div>
				<div class="mt-2 flex flex-wrap gap-4 text-xs text-neutral-400">
					<span class="flex items-center gap-1"><span class="size-3 rounded-sm bg-emerald-500"></span> New per {timeGran}</span>
					<span class="flex items-center gap-1"><span class="size-3 rounded-sm bg-sky-500"></span> Cumulative total ({a.total})</span>
					<span class="text-neutral-500">scroll sideways to pan · use hour/day/week + −/+ to zoom</span>
				</div>
			</div>

			<!-- filters + table -->
			<div class="mt-6 flex flex-wrap gap-3">
				<input bind:value={search} placeholder="Search name / mobile / email / ID" class="min-w-48 flex-1 rounded-lg border border-neutral-700 bg-neutral-900 px-4 py-2 text-sm outline-none focus:border-emerald-500" />
				<select bind:value={statusFilter} class="rounded-lg border border-neutral-700 bg-neutral-900 px-3 py-2 text-sm">
					<option value="ALL">All registered</option>
					<option value="DONE">Paid</option>
					<option value="OFFLINE">Free (Narayanpur)</option>
				</select>
			</div>
			<p class="mt-2 text-sm text-neutral-400">Showing {filtered.length} of {rows.length}</p>

			<div class="mt-2 overflow-x-auto rounded-xl border border-neutral-800">
				<table class="w-full min-w-[900px] text-left text-sm">
					<thead class="bg-neutral-900 text-neutral-400">
						<tr>{#each ['ID', 'Name', 'Mobile', 'Email', 'Gender', 'DOB', 'City', 'Category', 'T-shirt', 'Amount', 'Status', 'Registered'] as h (h)}<th class="whitespace-nowrap px-3 py-2 font-medium">{h}</th>{/each}</tr>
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
