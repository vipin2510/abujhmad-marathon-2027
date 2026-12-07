<!--
  Text — every piece of type on the site. Variant = role in the type scale;
  `as` picks the semantic tag (defaults follow the variant).
-->
<script lang="ts">
	import type { Snippet } from 'svelte';
	import { tv, cn } from '../utils/tv';
	import { responsive, type Responsive } from '../tokens/scale';
	import type { TextAlign } from '../layout/box';

	const text = tv({
		base: '',
		variants: {
			variant: {
				display:
					'font-display text-display font-extrabold tracking-[-0.02em] text-balance [font-stretch:72%]',
				title:
					'font-display text-title font-extrabold tracking-[-0.015em] text-balance [font-stretch:80%]',
				heading: 'font-display text-heading font-bold text-balance [font-stretch:90%]',
				body: 'text-body leading-(--leading-body)',
				callout: 'text-callout leading-(--leading-body)',
				caption: 'text-caption leading-snug',
				label: 'text-callout leading-snug font-semibold',
				numeral:
					'font-display text-numeral font-black tracking-[0.02em] [font-stretch:62%] tabular-nums'
			},
			tone: {
				default: '',
				muted: 'text-text-muted',
				subtle: 'text-text-subtle',
				accent: 'text-accent',
				danger: 'text-danger',
				success: 'text-success',
				onStrong: 'text-text-on-strong',
				onMedia: 'text-text-on-media',
				bib: 'text-bib-ink',
				inherit: 'text-inherit'
			},
			weight: {
				regular: 'font-normal',
				medium: 'font-medium',
				semibold: 'font-semibold',
				bold: 'font-bold',
				black: 'font-black'
			},
			measure: { true: 'max-w-[62ch]' },
			nowrap: { true: 'whitespace-nowrap' },
			tabular: { true: 'tabular-nums' }
		},
		defaultVariants: { variant: 'body', tone: 'default' }
	});

	type Variant =
		'display' | 'title' | 'heading' | 'body' | 'callout' | 'caption' | 'label' | 'numeral';
	type Tone =
		| 'default'
		| 'muted'
		| 'subtle'
		| 'accent'
		| 'danger'
		| 'success'
		| 'onStrong'
		| 'onMedia'
		| 'bib'
		| 'inherit';

	let {
		variant = 'body',
		tone = 'default',
		weight,
		align,
		measure = false,
		nowrap = false,
		tabular = false,
		as,
		id,
		children
	}: {
		variant?: Variant;
		tone?: Tone;
		weight?: 'regular' | 'medium' | 'semibold' | 'bold' | 'black';
		align?: Responsive<TextAlign>;
		measure?: boolean;
		nowrap?: boolean;
		tabular?: boolean;
		as?: string;
		id?: string;
		children: Snippet;
	} = $props();

	const DEFAULT_TAG: Record<Variant, string> = {
		display: 'h1',
		title: 'h2',
		heading: 'h3',
		body: 'p',
		callout: 'p',
		caption: 'p',
		label: 'span',
		numeral: 'span'
	};

	const cls = $derived(
		cn(
			text({ variant, tone, weight, measure, nowrap, tabular }),
			responsive(align, (a) => `text-${a}`)
		)
	);
</script>

<svelte:element this={as ?? DEFAULT_TAG[variant]} class={cls} {id}>
	{@render children()}
</svelte:element>
