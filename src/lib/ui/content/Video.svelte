<!-- Video — native player, loads nothing until played. -->
<script lang="ts">
	let {
		src,
		poster,
		label,
		ratio = '16/9'
	}: { src: string; poster?: string; label: string; ratio?: '16/9' | '4/3' } = $props();
</script>

<!-- svelte-ignore a11y_media_has_caption -->
<video
	class="block w-full rounded-media bg-black {ratio === '16/9' ? 'aspect-video' : 'aspect-[4/3]'}"
	{src}
	{poster}
	aria-label={label}
	controls
	playsinline
	preload="none"
></video>
