/**
 * Scroll reveal — views opt in with `reveal` (see BoxProps). One shared
 * IntersectionObserver marks elements `data-revealed` the first time they
 * scroll into view; motion.css does the animating. Content is only hidden
 * when JS is running and the user hasn't asked for reduced motion, so nothing
 * is ever stuck invisible.
 */
import { createAttachmentKey } from 'svelte/attachments';

export type Reveal = boolean | 'stagger';

let observer: IntersectionObserver | undefined;

function getObserver() {
	observer ??= new IntersectionObserver(
		(entries) => {
			for (const e of entries) {
				if (!e.isIntersecting) continue;
				(e.target as HTMLElement).dataset.revealed = '';
				observer!.unobserve(e.target);
			}
		},
		{ rootMargin: '0px 0px -12% 0px', threshold: 0.05 }
	);
	return observer;
}

function attach(node: Element) {
	const io = getObserver();
	io.observe(node);
	return () => io.unobserve(node);
}

const KEY = createAttachmentKey();

export function revealAttrs(mode: Reveal): Record<string | symbol, unknown> {
	if (!mode) return {};
	return { 'data-reveal': mode === 'stagger' ? 'stagger' : '', [KEY]: attach };
}
