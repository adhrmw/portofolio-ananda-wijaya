<script lang="ts">
    import type { ExperienceItem } from '$lib/data/experience';

    export let data: ExperienceItem;
</script>

<div class="group flex flex-col gap-2 border-b border-neutral-200 p-6 md:p-12 first:border-t first:border-neutral-200 last:border-b-0">
    <div class="flex justify-between items-baseline">
        <h3 class="text-xl font-bold text-neutral-900 group-hover:text-primary transition-colors">{data.role}</h3>
        <span class="text-neutral-400 text-sm font-mono">{data.period}</span>
    </div>
    <span class="text-neutral-600 font-medium">{data.company}</span>
    <p class="text-neutral-500 text-sm leading-relaxed">
        {data.description}
    </p>
</div>
