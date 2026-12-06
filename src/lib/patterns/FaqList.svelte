<script lang="ts">
	import { VStack, Disclosure } from '$lib/ui';
	import { FAQ } from '$lib/config/event';
	import { t } from '$lib/i18n';
</script>

<VStack spacing="none" border="top">
	{#each FAQ as key, i (key)}
		<Disclosure summary={$t(`faq.${key}.q`)} open={i === 0}>{$t(`faq.${key}.a`)}</Disclosure>
	{/each}
</VStack>
