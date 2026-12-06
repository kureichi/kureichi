<script lang="ts">
	let {
		class: klass
	}: {
		class: string;
	} = $props();
</script>

<div class="animate-pulse rounded-md bg-neutral-700 {klass}"></div>
