import type { RequestHandler } from './$types';

const SITE = 'https://www.runabhujhmad.in';
const PATHS = [
	'',
	'about',
	'editions',
	'prizes',
	'schedule',
	'route',
	'gallery',
	'faq',
	'contact',
	'register',
	'terms',
	'privacy',
	'shipping',
	'refund'
];

export const GET: RequestHandler = async () => {
	const urls = PATHS.map(
		(p) =>
			`  <url><loc>${SITE}/${p}</loc><changefreq>${p === '' ? 'daily' : 'weekly'}</changefreq><priority>${p === '' || p === 'register' ? '1.0' : '0.7'}</priority></url>`
	).join('\n');
	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;
	return new Response(xml, {
		headers: { 'Content-Type': 'application/xml', 'Cache-Control': 'public, max-age=3600' }
	});
};
