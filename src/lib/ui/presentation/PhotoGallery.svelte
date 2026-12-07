<!--
  PhotoGallery — tappable photo tiles that open a full-screen viewer.
  layout="mosaic": first photo large, the rest in a tight grid (editorial).
  layout="grid":   even 4:3 tiles (archive).
  The viewer is a <dialog>: Escape closes, ←/→ step through, swipe on touch.
-->
<script module lang="ts">
	export type GalleryPhoto = { thumb: string; src: string; alt: string };
</script>

<script lang="ts">
	import IconButton from '../controls/IconButton.svelte';
	import { cn } from '../utils/tv';

	let {
		photos,
		layout = 'grid',
		label,
		labels = { close: 'Close', prev: 'Previous photo', next: 'Next photo', open: 'Open photo' }
	}: {
		photos: GalleryPhoto[];
		layout?: 'mosaic' | 'grid';
		label: string;
		labels?: { close: string; prev: string; next: string; open: string };
	} = $props();

	let dialog: HTMLDialogElement | null = $state(null);
	let index = $state(0);
	let touchX = 0;
	const current = $derived(photos[index]);

	function open(i: number) {
		index = i;
		dialog?.showModal();
	}
	const step = (d: number) => (index = (index + d + photos.length) % photos.length);

	function onkeydown(e: KeyboardEvent) {
		if (e.key === 'ArrowRight') step(1);
		if (e.key === 'ArrowLeft') step(-1);
	}
</script>

<ul
	aria-label={label}
	class={cn(
		'grid gap-2 sm:gap-3',
		layout === 'mosaic' ? 'grid-cols-2 md:grid-cols-4' : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4'
	)}
>
	{#each photos as photo, i (photo.src)}
		{@const hero = layout === 'mosaic' && i === 0}
		<li class={cn(hero && 'col-span-2 md:row-span-2')}>
			<button
				type="button"
				onclick={() => open(i)}
				aria-label={`${labels.open}: ${photo.alt}`}
				class="group relative block h-full w-full overflow-hidden rounded-media bg-surface-sunken focus-visible:outline-offset-2"
			>
				<img
					src={photo.thumb}
					alt=""
					loading="lazy"
					decoding="async"
					class={cn(
						'block w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none',
						hero ? 'aspect-[4/3] md:aspect-auto md:h-full' : 'aspect-[4/3]'
					)}
				/>
				<span
					class="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
				></span>
			</button>
		</li>
	{/each}
</ul>

<dialog
	bind:this={dialog}
	aria-label={label}
	{onkeydown}
	onclick={(e) => e.target === dialog && dialog?.close()}
	ontouchstart={(e) => (touchX = e.touches[0].clientX)}
	ontouchend={(e) => {
		const dx = e.changedTouches[0].clientX - touchX;
		if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
	}}
	class="m-0 h-dvh max-h-none w-screen max-w-none bg-black/95 p-0 text-white backdrop:bg-black/80"
>
	{#if current}
		<div class="flex h-full flex-col">
			<div class="flex items-center justify-between gap-4 px-3 py-2 sm:px-5">
				<span class="text-callout text-white/70 tabular-nums" aria-live="polite">
					{index + 1} / {photos.length}
				</span>
				<IconButton
					icon="close"
					label={labels.close}
					variant="onMedia"
					onclick={() => dialog?.close()}
				/>
			</div>
			<figure
				class="flex min-h-0 flex-1 flex-col items-center justify-center gap-3 px-3 pb-4 sm:px-20"
			>
				<img
					src={current.src}
					alt={current.alt}
					class="min-h-0 max-w-full flex-1 rounded-control object-contain"
				/>
				<figcaption class="max-w-[62ch] text-center text-callout text-white/80">
					{current.alt}
				</figcaption>
			</figure>
			{#if photos.length > 1}
				<div
					class="pointer-events-none absolute inset-x-0 top-1/2 hidden -translate-y-1/2 justify-between px-3 sm:flex"
				>
					<span class="pointer-events-auto rounded-full bg-black/40">
						<IconButton
							icon="chevron-left"
							label={labels.prev}
							variant="onMedia"
							onclick={() => step(-1)}
						/>
					</span>
					<span class="pointer-events-auto rounded-full bg-black/40">
						<IconButton
							icon="chevron-right"
							label={labels.next}
							variant="onMedia"
							onclick={() => step(1)}
						/>
					</span>
				</div>
			{/if}
		</div>
	{/if}
</dialog>
