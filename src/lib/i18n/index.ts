import { writable, derived } from 'svelte/store';
import { dict, type Locale } from './dict';

const STORAGE_KEY = 'mad-locale';
const browser = typeof window !== 'undefined';

function initialLocale(): Locale {
	if (browser) {
		const saved = localStorage.getItem(STORAGE_KEY);
		if (saved === 'en' || saved === 'hi') return saved;
	}
	return 'hi'; // Hindi default for rural users
}

export const locale = writable<Locale>(initialLocale());

locale.subscribe((val) => {
	if (browser) {
		localStorage.setItem(STORAGE_KEY, val);
		document.documentElement.lang = val;
	}
});

export function toggleLocale() {
	locale.update((l) => (l === 'hi' ? 'en' : 'hi'));
}

/** $t('some.key') — falls back to English, then the key itself. */
export const t = derived(locale, ($locale) => {
	return (key: string): string => dict[$locale][key] ?? dict.en[key] ?? key;
});

export type { Locale };
