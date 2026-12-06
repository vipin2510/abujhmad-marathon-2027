// ============================================================================
// Layout scale — change a value here and every VStack/HStack/Box/Grid follows.
// Values are Tailwind spacing steps (×0.25rem). Keep tokens.css safelist in sync.
// ============================================================================

export const SPACE = {
	none: '0',
	'3xs': '0.5',
	'2xs': '1',
	xs: '2',
	sm: '3',
	md: '4',
	lg: '6',
	xl: '8',
	'2xl': '12',
	'3xl': '16',
	'4xl': '24'
} as const;
export type Space = keyof typeof SPACE;

export const BREAKPOINTS = ['base', 'sm', 'md', 'lg', 'xl'] as const;
export type Breakpoint = (typeof BREAKPOINTS)[number];

/** A value, or a per-breakpoint object: `'md'` or `{ base: 'sm', lg: 'xl' }`. */
export type Responsive<T> = T | Partial<Record<Breakpoint, T>>;

/**
 * Turn a responsive prop into Tailwind classes.
 * `responsive({ base: 'md', lg: 'xl' }, (v) => `gap-${SPACE[v]}`)` → `gap-4 lg:gap-8`
 */
export function responsive<T>(
	value: Responsive<T> | undefined,
	toClass: (v: T) => string
): string {
	if (value === undefined || value === null) return '';
	if (typeof value !== 'object') return toClass(value as T);
	return BREAKPOINTS.filter((bp) => (value as Record<string, T>)[bp] !== undefined)
		.map((bp) => {
			const cls = toClass((value as Record<string, T>)[bp] as T);
			if (bp === 'base') return cls;
			return cls
				.split(' ')
				.filter(Boolean)
				.map((c) => `${bp}:${c}`)
				.join(' ');
		})
		.join(' ');
}

export const space = (prefix: string) => (v: Space) => `${prefix}-${SPACE[v]}`;
