// Theme preference: follows the device ('system') unless the visitor picks one.
// The pre-paint script in app.html applies the saved choice before first render.
import { writable } from 'svelte/store';

export type ThemePref = 'system' | 'light' | 'dark';
const KEY = 'mad-theme';
const browser = typeof window !== 'undefined';

function read(): ThemePref {
	if (!browser) return 'system';
	try {
		const v = localStorage.getItem(KEY);
		return v === 'light' || v === 'dark' ? v : 'system';
	} catch {
		return 'system';
	}
}

export const theme = writable<ThemePref>(read());

theme.subscribe((pref) => {
	if (!browser) return;
	const root = document.documentElement;
	if (pref === 'system') delete root.dataset.theme;
	else root.dataset.theme = pref;
	try {
		if (pref === 'system') localStorage.removeItem(KEY);
		else localStorage.setItem(KEY, pref);
	} catch {
		/* private mode */
	}
});

const ORDER: ThemePref[] = ['system', 'light', 'dark'];
export function cycleTheme() {
	theme.update((p) => ORDER[(ORDER.indexOf(p) + 1) % ORDER.length]);
}
