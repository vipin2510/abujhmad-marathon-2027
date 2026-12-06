export const HERO_IMAGE = '/img/hero/hero.jpg';
export const VIDEO = { src: '/video/highlights.mp4', poster: '/img/video-poster.jpg' };

export const GALLERY = Array.from({ length: 9 }, (_, i) => `/img/gallery/g${i + 1}.jpg`);
/** Home page strip — the strongest frames first. */
export const GALLERY_PREVIEW = [2, 3, 1, 4, 5, 6].map((n) => `/img/gallery/g${n}.jpg`);
export const ABOUT_IMAGE = '/img/gallery/g1.jpg';
export const ABOUT_PAGE_IMAGE = '/img/gallery/g4.jpg';
