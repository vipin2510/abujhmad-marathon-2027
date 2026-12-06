<!--
  Image — `alt` is required (pass "" only for purely decorative images).
  `fill` makes it fill its cell. `backdrop` pins it behind a ZStack's other
  layers without letting the photo's own size dictate the stack's height.
  `parallax` lets it drift slower than the page while scrolling.
-->
<script lang="ts">
	import { cn } from '../utils/tv';
	import type { Radius } from '../layout/box';

	type Ratio = 'auto' | 'square' | '4/3' | '3/2' | '16/9' | '21/9' | '3/4';
	let {
		src,
		alt,
		ratio = 'auto',
		fit = 'cover',
		fill = false,
		backdrop = false,
		parallax = false,
		radius = 'none',
		priority = false,
		width,
		height,
		focus = 'center'
	}: {
		src: string;
		alt: string;
		ratio?: Ratio;
		fit?: 'cover' | 'contain';
		fill?: boolean;
		backdrop?: boolean;
		parallax?: boolean;
		radius?: Radius;
		priority?: boolean;
		width?: number;
		height?: number;
		focus?: 'center' | 'top' | 'bottom';
	} = $props();

	const RATIO: Record<Ratio, string> = {
		auto: '',
		square: 'aspect-square',
		'4/3': 'aspect-[4/3]',
		'3/2': 'aspect-[3/2]',
		'16/9': 'aspect-video',
		'21/9': 'aspect-[21/9]',
		'3/4': 'aspect-[3/4]'
	};
	const RADIUS: Record<Radius, string> = {
		none: '',
		control: 'rounded-control',
		surface: 'rounded-surface',
		media: 'rounded-media',
		chip: 'rounded-chip'
	};
	const FOCUS = { center: 'object-center', top: 'object-top', bottom: 'object-bottom' };
</script>

<img
	{src}
	{alt}
	{width}
	{height}
	loading={priority ? 'eager' : 'lazy'}
	fetchpriority={priority ? 'high' : undefined}
	decoding="async"
	class={cn(
		'block',
		backdrop ? 'absolute inset-0 -z-10 h-full w-full' : fill ? 'h-full w-full' : 'w-full',
		parallax && 'parallax will-change-transform',
		fit === 'cover' ? 'object-cover' : 'object-contain',
		FOCUS[focus],
		RATIO[ratio],
		RADIUS[radius]
	)}
/>
