<script lang="ts">
	let {
		class: klass,
		text = 'placeholder'
	}: {
		class: string;
		text?: string;
	} = $props();
</script>

<span
	aria-hidden="true"
	class="inline-block animate-pulse rounded bg-neutral-700 text-transparent select-none {klass}"
>
	{text}
</span>
