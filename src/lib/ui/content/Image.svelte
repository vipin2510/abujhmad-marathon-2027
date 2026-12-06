<!--
  Image — `alt` is required (pass "" only for purely decorative images).
  `fill` makes it cover its ZStack layer.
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
		fill ? 'h-full w-full' : 'w-full',
		fit === 'cover' ? 'object-cover' : 'object-contain',
		FOCUS[focus],
		RATIO[ratio],
		RADIUS[radius]
	)}
/>
