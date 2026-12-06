<!-- Spacer — takes up the free space in a stack, pushing siblings apart. -->
<script lang="ts">
	import { SPACE, type Space } from '../tokens/scale';

	let { min = 'none' }: { min?: Space } = $props();
	const MIN: Record<string, string> = {
		'0': '',
		'0.5': 'min-w-0.5 min-h-0.5',
		'1': 'min-w-1 min-h-1',
		'2': 'min-w-2 min-h-2',
		'3': 'min-w-3 min-h-3',
		'4': 'min-w-4 min-h-4',
		'6': 'min-w-6 min-h-6',
		'8': 'min-w-8 min-h-8',
		'12': 'min-w-12 min-h-12',
		'16': 'min-w-16 min-h-16',
		'24': 'min-w-24 min-h-24'
	};
</script>

<div class="flex-1 {MIN[SPACE[min]]}" aria-hidden="true"></div>
