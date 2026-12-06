<!-- ThemeToggle — cycles device → light → dark. -->
<script lang="ts">
	import { IconButton, theme, cycleTheme } from '$lib/ui';
	import { t } from '$lib/i18n';

	const ICON = { system: 'system', light: 'sun', dark: 'moon' } as const;
</script>

<IconButton icon={ICON[$theme]} label={$t(`common.theme_${$theme}`)} onclick={cycleTheme} />
