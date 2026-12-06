<!--
  Video — plays muted on a loop while it's on screen and pauses when it
  scrolls away (browsers only allow autoplay when muted). Controls stay, so
  people can unmute or pause. With reduced motion it waits for a tap.
-->
<script lang="ts">
	let {
		src,
		poster,
		label,
		ratio = '16/9',
		autoplay = true
	}: { src: string; poster?: string; label: string; ratio?: '16/9' | '4/3'; autoplay?: boolean } = $props();

	function playInView(video: HTMLVideoElement) {
		if (!autoplay || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		const io = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) video.play().catch(() => {});
				else video.pause();
			},
			{ threshold: 0.35 }
		);
		io.observe(video);
		return () => io.disconnect();
	}
</script>

<!-- svelte-ignore a11y_media_has_caption -->
<video
	{@attach playInView}
	class="block w-full rounded-media bg-black {ratio === '16/9' ? 'aspect-video' : 'aspect-[4/3]'}"
	{src}
	{poster}
	aria-label={label}
	controls
	muted
	loop
	playsinline
	preload="metadata"
></video>
