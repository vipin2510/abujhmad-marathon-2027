// Home page section order — reorder, add or remove sections here.
// The 2027 race → its five categories → its story → past editions → the events around race day → partners → register.
import Hero from '$lib/patterns/Hero.svelte';
import RaceFacts from '$lib/patterns/RaceFacts.svelte';
import RaceCategories from '$lib/patterns/RaceCategories.svelte';
import TShirtShowcase from '$lib/patterns/TShirtShowcase.svelte';
import RaceStory from '$lib/patterns/RaceStory.svelte';
import LegacySection from '$lib/patterns/LegacySection.svelte';
import MoreThanARace from '$lib/patterns/MoreThanARace.svelte';
import PartnerStrip from '$lib/patterns/PartnerStrip.svelte';
import RegisterBand from '$lib/patterns/RegisterBand.svelte';

export const HOME_SECTIONS = [
	Hero,
	RaceFacts,
	RaceCategories,
	TShirtShowcase,
	RaceStory,
	LegacySection,
	MoreThanARace,
	PartnerStrip,
	RegisterBand
];
