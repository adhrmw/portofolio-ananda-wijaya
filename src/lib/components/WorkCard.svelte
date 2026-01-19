<script lang="ts">
    import type { WorkCase } from "$lib/types";

    export let work: WorkCase;
</script>

<div class="flex flex-col gap-6 group p-6 md:p-10 border-b border-r border-neutral-200">
    <!-- Header -->
    <div class="flex justify-between items-center">
        <h3 class="text-2xl font-bold text-neutral-900 group-hover:text-primary transition-colors">
            <!-- <a href="/work/{work.slug}">{work.title}</a> -->
            {work.title}
        </h3>
        <span class="text-neutral-400 font-mono text-sm">{work.year}</span>
    </div>

    <!-- Description -->
    <p class="text-lg text-neutral-600 leading-relaxed max-w-2xl">
        {work.shortDesc}
    </p>

    <!-- Footer -->
    <div class="flex flex-col gap-4">
        <!-- Roles -->
        <div class="text-sm font-medium text-neutral-500">
            {work.roles.join(", ")}
        </div>

        <!-- Badges -->
        <div class="flex flex-wrap gap-2">
            {#each work.badges as badge}
                <span class="px-3 py-1 text-xs font-medium text-neutral-600 border border-neutral-200 rounded-full">
                    {badge}
                </span>
            {/each}
        </div>
    </div>
</div>
