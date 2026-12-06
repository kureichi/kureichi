<script lang="ts">
	import { goto } from '$app/navigation';
	import ButtonPrimary from '$components/button/ButtonPrimary.svelte';
	import ButtonSecondary from '$components/button/ButtonSecondary.svelte';
	import ContainerBody from '$components/container/ContainerBody.svelte';
	import ContainerRoot from '$components/container/ContainerRoot.svelte';
	import NavigationBarSpace from '$components/navbar/NavigationBarSpace.svelte';
	import PageHeader from '$components/page/PageHeader.svelte';
	import type { Data, WorkType } from '$src/lib/type.js';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { getTitle } from '$src/lib/util.js';
	import Work from '$components/work/Work.svelte';

	let category = $derived(page.url.searchParams.get('category') ?? 'All');

	let streamResult = $state<Data | null>(null);
	$effect(() => {
		data.streamedData.then((result) => {
			streamResult = result;
		});
	});

	let works: WorkType[] = $derived.by(() => {
		if (!streamResult) return [];

		let workList = [];
		for (let work of streamResult.workList) {
			if (work.category != category && category != 'All') {
				continue;
			}

			workList.push(work);
		}

		return workList;
	});

	let mdCols = $derived(Math.min(2, works.length > 0 ? works.length : 2));
	let lgCols = $derived(Math.min(3, works.length > 0 ? works.length : 3));

	let { children, data } = $props();
</script>

<svelte:head>
	<title>{getTitle('Works')}</title>
</svelte:head>

<NavigationBarSpace />

<PageHeader title="WORKS" description="I'm ready to bring your stories and ideas to life." />

<ContainerRoot>
	<ContainerBody>
		<div class="mt-12 flex flex-col gap-8">
			<div class="flex w-full flex-wrap justify-center gap-2">
				{#if category == 'All'}
					<ButtonPrimary>All</ButtonPrimary>
				{:else}
					<ButtonSecondary onclick={() => goto(resolve('works'))}>All</ButtonSecondary>
				{/if}

				{#if streamResult}
					{#each streamResult.categoryList as ownCategory (ownCategory)}
						{#if category == ownCategory}
							<ButtonPrimary>{ownCategory}</ButtonPrimary>
						{:else}
							<ButtonSecondary onclick={() => goto(resolve(`works?category=${ownCategory}`))}
								>{ownCategory}</ButtonSecondary
							>
						{/if}
					{/each}
				{/if}
			</div>

			{#if streamResult && works.length == 0}
				<div class="flex w-full justify-center">
					<p class="w-fit opacity-80">
						There are a lot of things that haven't been included here yet, so please stay tuned!<br
						/>- Kureichi
					</p>
				</div>
			{:else}
				<div
					class="works-grid grid w-full grid-cols-1 justify-center gap-4 md:grid-cols-(--md-cols) lg:grid-cols-(--lg-cols)"
					style="--md-cols: repeat({mdCols}, minmax(0, 1fr)); --lg-cols: repeat({lgCols}, minmax(0, 1fr))"
				>
					{#if works.length > 0}
						{#each works as work (work.youtubeVideoID)}
							<Work {work} />
						{/each}
					{:else}
						<Work />
						<Work />
						<Work />
					{/if}
				</div>
			{/if}
		</div>
	</ContainerBody>
</ContainerRoot>

{@render children()}
