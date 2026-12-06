// Site navigation — one list drives the header, mobile sheet and footer.
export const NAV = [
	{ href: '/about', key: 'nav.about' },
	{ href: '/prizes', key: 'nav.prizes' },
	{ href: '/schedule', key: 'nav.schedule' },
	{ href: '/route', key: 'nav.route' },
	{ href: '/gallery', key: 'nav.gallery' },
	{ href: '/faq', key: 'nav.faq' },
	{ href: '/contact', key: 'nav.contact' }
] as const;

export const FOOTER_EXPLORE = NAV.slice(0, 5);
export const FOOTER_HELP = NAV.slice(5);
