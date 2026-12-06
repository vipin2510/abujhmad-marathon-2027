<!-- Icon — one stroke weight, sized from the type scale. Decorative unless `label` is given. -->
<script lang="ts">
	import { ICONS, type IconName } from './icons';

	let {
		name,
		size = 'md',
		tone = 'inherit',
		label,
		spin = false
	}: {
		name: IconName;
		size?: 'sm' | 'md' | 'lg' | 'xl';
		tone?: 'inherit' | 'accent' | 'muted' | 'danger' | 'success' | 'onStrong';
		label?: string;
		spin?: boolean;
	} = $props();

	const PX = { sm: 16, md: 20, lg: 24, xl: 32 };
	const TONE = {
		inherit: '',
		accent: 'text-accent',
		muted: 'text-text-muted',
		danger: 'text-danger',
		success: 'text-success',
		onStrong: 'text-text-on-strong'
	};
	const Cmp = $derived(ICONS[name]);
</script>

<Cmp
	size={PX[size]}
	strokeWidth={1.75}
	class="shrink-0 {TONE[tone]} {spin ? 'animate-spin motion-reduce:animate-none' : ''}"
	aria-hidden={label ? undefined : 'true'}
	aria-label={label}
	role={label ? 'img' : undefined}
/>
