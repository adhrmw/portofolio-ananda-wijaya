<script>
    import { manifesto } from "$lib/data/manifesto";
    import ManifestoItem from "$lib/components/ManifestoItem.svelte";
    import ArrowLink from "$lib/components/ArrowLink.svelte";
</script>

<section class="flex flex-col items-center px-6 py-24 md:py-32">
    <div class="max-w-2xl w-full flex flex-col gap-16">
        
        <!-- Header -->
        <div class="text-center space-y-4">
            <h1 class="text-ink-dark text-4xl md:text-6xl font-black tracking-tighter">
                The Clarity <br/> <span class="highlight-marker">Manifesto.</span>
            </h1>
            <p class="text-neutral-500 text-lg md:text-xl font-medium tracking-tight">
                Principles for navigating entropy.
            </p>
        </div>

        <!-- Divider -->
        <div class="w-full h-px bg-neutral-200"></div>

        <!-- Points -->
        <div class="space-y-12">
            {#each manifesto as item}
                <ManifestoItem {...item} />
            {/each}
        </div>

        <!-- Footer -->
        <div class="pt-8">
            <ArrowLink href="/">Return Home</ArrowLink>
        </div>
    </div>
</section>
