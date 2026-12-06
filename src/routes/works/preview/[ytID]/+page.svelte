<script lang="ts">
	import { goto } from '$app/navigation';
	import VideoModal from '$components/modal/VideoModal.svelte';
	let { data } = $props();
</script>

{#await data.streamedData}
	<VideoModal workData={null} onClose={() => goto('/works')} />
{:then data}
	<VideoModal workData={data.workData || null} onClose={() => goto('/works')} />
{/await}
