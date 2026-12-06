// ============================================================================
// Tribal figures — hand-traced from the AbujhMAD logo artwork: bison-horn
// dancers (Madia/Muria headdress), the madar drummer, the runner, sal trees
// and birds. Pure path data so they theme via CSS (no colours baked in).
//
// tone: 'figure' = laterite red (dress, drum) · 'detail' = text colour (heads,
//        limbs, horns) · 'leaf' = forest green
// ============================================================================

export type FigureTone = 'figure' | 'detail' | 'leaf';
export interface FigurePart {
	d: string;
	tone: FigureTone;
	/** stroke width; omit for a filled shape */
	stroke?: number;
}
export interface Figure {
	w: number;
	h: number;
	parts: FigurePart[];
}

const circle = (cx: number, cy: number, r: number) =>
	`M${cx - r} ${cy}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0Z`;

export const FIGURES = {
	/** Bison-horn dancer, arms out to hold hands with the next dancer. */
	dancer: {
		w: 48,
		h: 96,
		parts: [
			// plume
			{ d: 'M24 13 L21 5 M24 13 L24 3 M24 13 L27 5', tone: 'leaf', stroke: 2 },
			// horns
			{ d: 'M16 21 C9 20 6 15 7 10', tone: 'detail', stroke: 2.5 },
			{ d: 'M32 21 C39 20 42 15 41 10', tone: 'detail', stroke: 2.5 },
			// headdress band
			{ d: 'M15 21 Q24 11 33 21 L32 24 Q24 16 16 24 Z', tone: 'figure' },
			// face
			{ d: circle(24, 26, 5.5), tone: 'detail' },
			// arms
			{ d: 'M16 35 L0 47', tone: 'detail', stroke: 2.5 },
			{ d: 'M32 35 L48 47', tone: 'detail', stroke: 2.5 },
			// torso + skirt (two triangles meeting at the waist)
			{ d: 'M14 33 L34 33 L24 52 Z', tone: 'figure' },
			{ d: 'M24 50 L35 84 L13 84 Z', tone: 'figure' },
			// legs
			{ d: 'M20 84 L19 94 M28 84 L29 94', tone: 'detail', stroke: 2.5 }
		]
	},
	/** Madar drummer mid-step. */
	drummer: {
		w: 64,
		h: 96,
		parts: [
			{ d: 'M31 8 L36 1', tone: 'leaf', stroke: 2 },
			{ d: circle(30, 14, 6), tone: 'detail' },
			{ d: 'M21 23 L39 23 L30 40 Z', tone: 'detail' },
			{ d: 'M30 39 L21 56 L39 56 Z', tone: 'detail' },
			{ d: 'M23 26 L12 40 M37 26 L52 40', tone: 'detail', stroke: 2.5 },
			// drum + straps
			{ d: 'M14 36 H50 A8 8 0 0 1 50 52 H14 A8 8 0 0 1 14 36 Z', tone: 'figure' },
			{ d: 'M22 37 V51 M30 37 V51 M38 37 V51 M46 37 V51', tone: 'detail', stroke: 1.5 },
			// dancing legs
			{ d: 'M26 56 L17 72 L22 92 M34 56 L44 70 L41 92', tone: 'detail', stroke: 2.5 }
		]
	},
	/** Runner — the race itself, in the same two-triangle body language. */
	runner: {
		w: 48,
		h: 96,
		parts: [
			{ d: circle(29, 15, 6), tone: 'detail' },
			{ d: 'M19 25 L37 23 L29 41 Z', tone: 'figure' },
			{ d: 'M29 40 L20 55 L35 55 Z', tone: 'figure' },
			{ d: 'M22 27 L11 37 L17 46 M35 25 L43 34 L47 27', tone: 'detail', stroke: 2.5 },
			{ d: 'M24 55 L14 72 L3 73 M31 55 L37 73 L30 92', tone: 'detail', stroke: 2.5 }
		]
	},
	/** Sal tree. */
	tree: {
		w: 44,
		h: 96,
		parts: [
			{ d: 'M20 94 L21 56 L23 56 L24 94 Z', tone: 'detail' },
			{ d: circle(22, 42, 13), tone: 'leaf' },
			{ d: circle(12, 54, 8), tone: 'leaf' },
			{ d: circle(32, 54, 8), tone: 'leaf' }
		]
	},
	/** Pair of birds in flight. */
	birds: {
		w: 48,
		h: 96,
		parts: [
			{ d: 'M6 22 Q12 14 20 21 Q28 14 34 22 Q27 18 20 25 Q13 18 6 22 Z', tone: 'leaf' },
			{ d: 'M24 40 Q28 35 33 39 Q38 35 42 40 Q37 38 33 42 Q29 38 24 40 Z', tone: 'leaf' }
		]
	},
	/** Safety-pin hole for the race bib. */
	pin: {
		w: 16,
		h: 16,
		parts: [{ d: circle(8, 8, 4), tone: 'detail' }]
	}
} satisfies Record<string, Figure>;

export type FigureName = keyof typeof FIGURES;

/** The frieze rhythm: a line of dancers broken by drummers, runners and trees. */
export const FRIEZE: FigureName[] = [
	'tree',
	'dancer',
	'dancer',
	'dancer',
	'drummer',
	'dancer',
	'dancer',
	'birds',
	'runner',
	'dancer',
	'dancer',
	'dancer',
	'drummer',
	'tree'
];
