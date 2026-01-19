<script lang="ts">
   import type { WorkCase } from "$lib/types";
   export let work: WorkCase;
</script>

<header class="px-6 py-20 md:py-32 max-w-7xl mx-auto border-b border-neutral-200">
    <div class="max-w-4xl space-y-8">
        <div class="space-y-2">
            <h1 class="text-4xl md:text-6xl font-black tracking-tighter text-ink-dark leading-tight">
                {work.title}
            </h1>
            <div class="flex flex-wrap items-baseline gap-4 text-neutral-400 font-mono text-sm uppercase tracking-wider">
                <span>{work.year}</span>
                <span>•</span>
                <span>{work.duration}</span>
            </div>
        </div>

        <p class="text-xl md:text-2xl text-neutral-600 font-medium leading-relaxed max-w-2xl">
            {work.shortDesc}
        </p>

        <div class="flex flex-wrap gap-x-2 gap-y-1 text-sm text-neutral-500 font-medium pt-4">
            {#each work.roles as badge}
                <span class="px-3 py-1 text-xs font-medium text-neutral-600 border border-neutral-200 rounded-full">
                    {badge}
                </span>
            {/each}
        </div>
    </div>
</header>
