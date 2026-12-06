// Home page section order — reorder, add or remove sections here.
import Hero from '$lib/patterns/Hero.svelte';
import RaceFacts from '$lib/patterns/RaceFacts.svelte';
import AboutSplit from '$lib/patterns/AboutSplit.svelte';
import VideoFeature from '$lib/patterns/VideoFeature.svelte';
import GalleryStrip from '$lib/patterns/GalleryStrip.svelte';
import PartnerStrip from '$lib/patterns/PartnerStrip.svelte';
import RegisterBand from '$lib/patterns/RegisterBand.svelte';

export const HOME_SECTIONS = [
	Hero,
	RaceFacts,
	AboutSplit,
	VideoFeature,
	GalleryStrip,
	PartnerStrip,
	RegisterBand
];
