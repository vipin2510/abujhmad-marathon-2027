import type { HTMLAttributes } from 'svelte/elements';
import type { Snippet } from 'svelte';
import { responsive, space, type Responsive, type Space } from '../tokens/scale';
import { tv, cn } from '../utils/tv';
import { revealAttrs, type Reveal } from '../system/reveal';

export type Background =
	| 'none'
	| 'surface'
	| 'raised'
	| 'sunken'
	| 'strong'
	| 'scrim'
	| 'bib'
	| 'paper'
	| 'plate'
	| 'media-fade';
export type Radius = 'none' | 'control' | 'surface' | 'media' | 'chip';
export type ContainerWidth = 'narrow' | 'prose' | 'content' | 'wide';
export type TextAlign = 'left' | 'center' | 'right';

/** Props every layout view shares (SwiftUI-style "modifiers"). */
export interface BoxProps extends Omit<HTMLAttributes<HTMLElement>, 'class' | 'style'> {
	as?: string;
	padding?: Responsive<Space>;
	paddingX?: Responsive<Space>;
	paddingY?: Responsive<Space>;
	paddingTop?: Responsive<Space>;
	paddingBottom?: Responsive<Space>;
	background?: Background;
	radius?: Radius;
	border?: boolean | 'strong' | 'top' | 'bottom';
	grow?: boolean;
	shrink?: boolean;
	clip?: boolean;
	width?: 'auto' | 'full' | 'fit';
	height?: 'auto' | 'full' | 'screen' | 'hero' | 'header';
	textAlign?: Responsive<TextAlign>;
	sticky?: 'top' | 'bottom' | 'belowHeader';
	layer?: 'base' | 'raised' | 'overlay';
	/** Fade up into place when scrolled into view. 'stagger' reveals each child in turn. */
	reveal?: Reveal;
	/** Escape hatch for code inside src/lib/ui only. Patterns/routes must not use it. */
	class?: string;
	style?: string;
	children?: Snippet;
	href?: string;
	ref?: HTMLElement | null;
}

const boxStyle = tv({
	base: '',
	variants: {
		background: {
			none: '',
			surface: 'bg-surface text-text',
			raised: 'bg-surface-raised text-text',
			sunken: 'bg-surface-sunken text-text',
			strong: 'bg-surface-strong text-text-on-strong',
			scrim: 'bg-surface-scrim text-text-on-media',
			bib: 'bg-bib text-text-on-strong',
			paper: 'bg-paper text-ink',
			plate: 'bg-surface-plate text-ink',
			'media-fade':
				'bg-[linear-gradient(90deg,rgb(0_0_0/0.82)_0%,rgb(0_0_0/0.55)_45%,rgb(0_0_0/0.15)_100%),linear-gradient(0deg,rgb(0_0_0/0.75)_0%,transparent_45%)] text-text-on-media'
		},
		radius: {
			none: '',
			control: 'rounded-control',
			surface: 'rounded-surface',
			media: 'rounded-media',
			chip: 'rounded-chip'
		},
		border: {
			false: '',
			true: 'border border-line',
			strong: 'border border-line-strong',
			top: 'border-t border-line',
			bottom: 'border-b border-line'
		},
		grow: { true: 'min-w-0 flex-1' },
		noShrink: { true: 'shrink-0' },
		clip: { true: 'overflow-hidden' },
		width: { auto: '', full: 'w-full', fit: 'w-fit' },
		height: {
			auto: '',
			full: 'h-full',
			screen: 'min-h-dvh',
			hero: 'min-h-[max(34rem,calc(100svh-var(--header-h)-1px))]',
			header: 'h-(--header-h)'
		},
		sticky: {
			top: 'sticky top-0',
			bottom: 'sticky bottom-0',
			belowHeader: 'sticky top-[calc(var(--header-h)+1.5rem)]'
		},
		layer: { base: '', raised: 'z-10', overlay: 'z-50' }
	}
});

export function boxClasses(p: BoxProps, extra = ''): string {
	return cn(
		boxStyle({
			background: p.background ?? 'none',
			radius: p.radius ?? 'none',
			border: (p.border ?? false) as never,
			grow: p.grow,
			noShrink: p.shrink === false,
			clip: p.clip,
			width: p.width,
			height: p.height,
			sticky: p.sticky,
			layer: p.layer
		}),
		responsive(p.padding, space('p')),
		responsive(p.paddingX, space('px')),
		responsive(p.paddingY, space('py')),
		responsive(p.paddingTop, space('pt')),
		responsive(p.paddingBottom, space('pb')),
		responsive(p.textAlign, (v) => `text-${v}`),
		extra,
		p.class
	);
}

const BOX_KEYS = [
	'as',
	'padding',
	'paddingX',
	'paddingY',
	'paddingTop',
	'paddingBottom',
	'background',
	'radius',
	'border',
	'grow',
	'shrink',
	'clip',
	'width',
	'height',
	'textAlign',
	'sticky',
	'layer',
	'reveal',
	'class',
	'children',
	'ref'
] as const;

/** Split view props into (box modifiers, remaining HTML attributes). */
export function splitBox<T extends Record<string, unknown>>(props: T, own: readonly string[] = []) {
	const rest: Record<string, unknown> = {};
	for (const k of Object.keys(props)) {
		if (!(BOX_KEYS as readonly string[]).includes(k) && !own.includes(k)) rest[k] = props[k];
	}
	if (props.reveal) Object.assign(rest, revealAttrs(props.reveal as Reveal));
	return rest;
}
