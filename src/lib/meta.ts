// Collects lightweight, non-sensitive client attribution to store with a
// registration (merged server-side into the `meta` jsonb column).
export function collectClientMeta(): Record<string, unknown> {
	if (typeof window === 'undefined') return {};
	const params = new URLSearchParams(window.location.search);
	const utm: Record<string, string> = {};
	for (const k of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content']) {
		const v = params.get(k);
		if (v) utm[k] = v;
	}
	return {
		landing_url: window.location.href,
		referrer: document.referrer || null,
		language: navigator.language,
		screen: `${window.screen.width}x${window.screen.height}`,
		viewport: `${window.innerWidth}x${window.innerHeight}`,
		timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
		platform: (navigator as Navigator & { userAgentData?: { platform?: string } }).userAgentData
			?.platform ?? navigator.platform,
		...(Object.keys(utm).length ? { utm } : {})
	};
}
