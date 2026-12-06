import type { Locale } from '$lib/i18n';

const INTL: Record<Locale, string> = { en: 'en-IN', hi: 'hi-IN' };

/** 21 February 2027 / 21 फ़रवरी 2027 */
export function formatDate(iso: string, locale: Locale): string {
	return new Intl.DateTimeFormat(INTL[locale], {
		day: 'numeric',
		month: 'long',
		year: 'numeric',
		timeZone: 'Asia/Kolkata'
	}).format(new Date(iso));
}

/** 6:00 am / 6:00 (Hindi copy adds सुबह … बजे) */
export function formatTime(iso: string, locale: Locale): string {
	return new Intl.DateTimeFormat(INTL[locale], {
		hour: 'numeric',
		minute: '2-digit',
		hourCycle: locale === 'hi' ? 'h23' : 'h12',
		timeZone: 'Asia/Kolkata'
	}).format(new Date(iso));
}

/** ₹1,00,000 */
export function formatRupees(n: number): string {
	return `₹${n.toLocaleString('en-IN')}`;
}

/** 1st / पहला */
export function rankLabel(n: number, locale: Locale): string {
	if (locale === 'hi') {
		const words = ['पहला', 'दूसरा', 'तीसरा', 'चौथा', 'पाँचवाँ', 'छठा'];
		return words[n - 1] ?? `${n}वाँ`;
	}
	const s = ['th', 'st', 'nd', 'rd'];
	const v = n % 100;
	return n + (s[(v - 20) % 10] || s[v] || s[0]);
}
