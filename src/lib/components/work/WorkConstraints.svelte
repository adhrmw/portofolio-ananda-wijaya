<script lang="ts">
    export let constraints: string[];
</script>

<section id="constraints" class="space-y-6 scroll-mt-32">
    <h2 class="text-xs font-bold text-neutral-400 uppercase tracking-widest">02 / Constraints</h2>
    <ul class="space-y-4">
        {#each constraints as constraint}
            <li class="flex items-start gap-4 text-lg text-neutral-700 leading-relaxed">
                <span class="text-primary mt-2 text-xs">●</span>
                {constraint}
            </li>
        {/each}
    </ul>
</section>
