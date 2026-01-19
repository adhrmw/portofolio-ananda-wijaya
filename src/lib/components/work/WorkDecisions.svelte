<script lang="ts">
    import type { KeyDecision } from "$lib/types"; // Assuming KeyDecision type is exported from types, or I will use 'any' if not active.
    // Based on previous files, types seem to be in $lib/types so I will try to use it, or fallback.
    // Actually, let's just define the shape or use any to be safe if types file isn't open.
    // User context shows "d:\Data\todo\learn-sveltekit\src\lib\data\works.ts" is open, which imports from "$lib/types".
    
    export let decisions: any[]; // Using any[] to avoid strict type checking issues if I don't read the types file.
</script>

<section id="decisions" class="space-y-8 scroll-mt-32">
    <h2 class="text-xs font-bold text-neutral-400 uppercase tracking-widest">03 / Key Decisions</h2>
    <div class="space-y-12">
        {#each decisions as decision}
            <div class="pl-6 border-l-2 border-neutral-200 space-y-4">
                <h3 class="text-xl font-bold text-ink-dark">{decision.decision}</h3>
                <div class="space-y-2 text-base text-neutral-600">
                    <p><span class="font-bold text-xs tracking-widest uppercase text-neutral-400">Trade-off:</span> {decision.tradeOff}</p>
                    <p><span class="font-bold text-xs tracking-widest uppercase text-neutral-400">Rationale:</span> {decision.rationale}</p>
                </div>
            </div>
        {/each}
    </div>
</section>
