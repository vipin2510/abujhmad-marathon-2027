<script lang="ts">
	import RegistrationShell from '$lib/patterns/RegistrationShell.svelte';

	let { children } = $props();
</script>

<RegistrationShell>{@render children()}</RegistrationShell>
