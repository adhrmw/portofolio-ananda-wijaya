<script lang="ts">
    export let outcomes: string[];
</script>

<section id="outcomes" class="space-y-6 scroll-mt-32">
    <h2 class="text-xs font-bold text-neutral-400 uppercase tracking-widest">05 / Outcomes</h2>
    <div class="grid gap-6">
        {#each outcomes as outcome}
            <div class="bg-neutral-50 p-6 md:p-8 border border-neutral-100">
                <p class="text-lg font-medium text-neutral-800">{outcome}</p>
            </div>
        {/each}
    </div>
</section>
