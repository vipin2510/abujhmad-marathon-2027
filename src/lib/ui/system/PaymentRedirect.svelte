<!--
  PaymentRedirect — declaratively renders a gateway's hosted-checkout form and
  submits it once mounted. Replaces hand-built DOM in the old pay.ts.
-->
<script lang="ts">
	let { url, fields }: { url: string; fields: Record<string, string> } = $props();
	let form: HTMLFormElement | null = $state(null);

	$effect(() => {
		form?.submit();
	});
</script>

<form bind:this={form} method="POST" action={url} hidden>
	{#each Object.entries(fields) as [name, value] (name)}
		<input type="hidden" {name} {value} />
	{/each}
</form>
