<!-- LocaleToggle — switches Hindi ⇄ English. Shows the language you'll switch to. -->
<script lang="ts">
	import { Button } from '$lib/ui';
	import { t, toggleLocale } from '$lib/i18n';
</script>

<Button variant="secondary" size="sm" icon="language" onclick={toggleLocale}>
	{$t('common.lang_switch')}
</Button>
