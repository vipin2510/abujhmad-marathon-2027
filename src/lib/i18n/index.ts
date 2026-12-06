import { writable, derived } from 'svelte/store';
import { dict, type Locale } from './dict';

const STORAGE_KEY = 'mad-locale';
const browser = typeof window !== 'undefined';

function initialLocale(): Locale {
	if (browser) {
		try {
			const saved = localStorage.getItem(STORAGE_KEY);
			if (saved === 'en' || saved === 'hi') return saved;
		} catch {
			/* private mode */
		}
	}
	return 'hi'; // Hindi default for rural users
}

export const locale = writable<Locale>(initialLocale());

locale.subscribe((val) => {
	if (!browser) return;
	try {
		localStorage.setItem(STORAGE_KEY, val);
	} catch {
		/* private mode */
	}
	document.documentElement.lang = val;
});

export function toggleLocale() {
	locale.update((l) => (l === 'hi' ? 'en' : 'hi'));
}

export type Params = Record<string, string | number>;

/**
 * $t('some.key') — falls back to English, then the key itself.
 * $t('reg.step_label', { n: 2, total: 3 }) fills `{n}` / `{total}` placeholders.
 */
export const t = derived(locale, ($locale) => {
	return (key: string, params?: Params): string => {
		const raw = dict[$locale][key] ?? dict.en[key] ?? key;
		if (!params) return raw;
		return raw.replace(/\{(\w+)\}/g, (m, k) => (k in params ? String(params[k]) : m));
	};
});

export type { Locale };
