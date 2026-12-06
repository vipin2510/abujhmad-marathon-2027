import { responsive, space, type Responsive, type Space } from '../tokens/scale';
import type { BoxProps } from './box';

/** v-reverse: vertical with the last child on top (e.g. primary action first on phones). */
export type Axis = 'v' | 'h' | 'v-reverse';
/** SwiftUI aliases are accepted: leading/trailing (VStack), top/bottom (HStack). */
export type Align =
	| 'start'
	| 'center'
	| 'end'
	| 'stretch'
	| 'baseline'
	| 'leading'
	| 'trailing'
	| 'top'
	| 'bottom';
export type Justify = 'start' | 'center' | 'end' | 'between';

export interface StackProps extends BoxProps {
	axis?: Responsive<Axis>;
	spacing?: Responsive<Space>;
	align?: Responsive<Align>;
	justify?: Responsive<Justify>;
	wrap?: boolean;
}

const ALIGN: Record<Align, string> = {
	start: 'items-start',
	leading: 'items-start',
	top: 'items-start',
	center: 'items-center',
	end: 'items-end',
	trailing: 'items-end',
	bottom: 'items-end',
	stretch: 'items-stretch',
	baseline: 'items-baseline'
};

export const STACK_KEYS = ['axis', 'spacing', 'align', 'justify', 'wrap'] as const;

export function stackClasses(p: StackProps, defaults: { axis: Axis; align: Align }): string {
	return [
		'flex',
		responsive(p.axis ?? defaults.axis, (a) => (a === 'v' ? 'flex-col' : a === 'v-reverse' ? 'flex-col-reverse' : 'flex-row')),
		responsive(p.spacing ?? 'md', space('gap')),
		responsive(p.align ?? defaults.align, (a) => ALIGN[a]),
		responsive(p.justify, (j) => `justify-${j}`),
		p.wrap ? 'flex-wrap' : ''
	]
		.filter(Boolean)
		.join(' ');
}
