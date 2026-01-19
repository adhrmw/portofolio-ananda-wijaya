<script>
    import { workCases } from '$lib/data/works';
    import WorkCard from '$lib/components/WorkCard.svelte';
</script>

<section class="flex flex-col px-6 py-20 md:py-32 border-b border-neutral-200 bg-white">
    <div class="max-w-6xl w-full mx-auto flex flex-col gap-12">
        <!-- Hero Title -->
        <div>
            <h1 class="text-ink-dark text-5xl md:text-8xl font-black leading-[0.9] tracking-tighter">
                Selected Works & <br/> <span class="highlight-marker">Case Studies</span>
            </h1>
        </div>
    </div>
</section>

<div class="w-full mx-auto grid grid-cols-1 md:grid-cols-2 divide-neutral-200">
    {#each workCases as work}
        <WorkCard {work} />
    {/each}
</div>