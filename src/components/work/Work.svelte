<script lang="ts">
	import { resolve } from '$app/paths';
	import Skeleton from '$components/skeleton/Skeleton.svelte';
	import SkeletonText from '$components/skeleton/SkeletonText.svelte';
	import type { WorkType } from '$src/lib/type';

	let isHover = $state(false);
	let { work }: { work?: WorkType } = $props();
</script>

<a
	href={resolve('/works/preview/[ytID]', { ytID: work?.youtubeVideoID || 'placeholder' })}
	class="flex cursor-pointer flex-col gap-2 text-left transition-all"
	onmouseenter={() => (isHover = true)}
	onmouseleave={() => (isHover = false)}
	data-modal
	data-modal-type="PREVIEW"
>
	<div class="aspect-video w-full max-w-200 overflow-hidden">
		{#if work}
			<img
				class="w-full object-cover transition-transform {isHover ? 'scale-105' : ''}"
				src="https://img.youtube.com/vi/{work.youtubeVideoID}/maxresdefault.jpg"
				alt=""
			/>
		{:else}
			<Skeleton class="h-full w-full object-cover" />
		{/if}
	</div>
	<div class="flex flex-col gap-1">
		{#if work}
			<div class="font-bold">{work.name}</div>
			<div class="text-sm opacity-80">{work.description}</div>
		{:else}
			<SkeletonText class="font-bold" />
			<SkeletonText class="text-sm" />
		{/if}
	</div>
</a>
