<script lang="ts">
	import Skeleton from '$components/skeleton/Skeleton.svelte';
	import SkeletonText from '$components/skeleton/SkeletonText.svelte';
	import type { WorkType } from '$src/lib/type';
	import ModalBase from './ModalBase.svelte';

	let {
		workData = null,
		onClose = () => null
	}: {
		workData: WorkType | null;
		onClose: () => void;
	} = $props();
</script>

<ModalBase {onClose}>
	<div
		class="relative flex w-full flex-col gap-4 rounded-2xl border-2 border-neutral-700 bg-neutral-800 p-4 md:p-8"
	>
		<button onclick={onClose} class="w-fit cursor-pointer">
			<i class="ph ph-arrow-left ph-lg"></i>
		</button>
		<div class="flex flex-1 overflow-hidden rounded-xl">
			{#if workData?.youtubeVideoID}
				<iframe
					class="aspect-video h-auto w-full"
					src="https://www.youtube.com/embed/{workData.youtubeVideoID}?autoplay=1"
					title="YouTube video player"
					frameborder="0"
					allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
					referrerpolicy="strict-origin-when-cross-origin"
					allowfullscreen
				></iframe>
			{:else}
				<Skeleton class="aspect-video h-auto w-full" />
			{/if}
		</div>
		<div class="flex flex-col gap-2">
			{#if workData?.name}
				<p class="text-xl font-medium">{workData.name}</p>
				<p class="text-sm text-neutral-300">{workData.description}</p>
			{:else}
				<SkeletonText class="w-full text-xl" />
				<SkeletonText class="w-full text-sm" />
			{/if}
		</div>
	</div>
</ModalBase>
