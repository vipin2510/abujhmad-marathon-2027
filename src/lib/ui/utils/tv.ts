import { createTV, clsx } from 'tailwind-variants';
import { extendTailwindMerge } from 'tailwind-merge';

// Teach tailwind-merge our custom token names so e.g. `text-body` (size) and
// `text-text-muted` (colour) don't cancel each other out.
const twMerge = extendTailwindMerge({
	extend: {
		theme: {
			text: ['display', 'title', 'heading', 'body', 'callout', 'caption', 'numeral'],
			radius: ['control', 'surface', 'media', 'chip']
		}
	}
});

export const tv = createTV({ twMerge });

export const cn = (...classes: Parameters<typeof clsx>) => twMerge(clsx(...classes));
