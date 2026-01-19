<script lang="ts">
    export let images: { src: string; caption: string; intent?: string }[];
</script>

<section id="visuals" class="space-y-12 scroll-mt-32">
    <h2 class="text-xs font-bold text-neutral-400 uppercase tracking-widest">07 / Visuals</h2>
    {#each images as img}
        <figure class="space-y-3">
            <img src={img.src} alt={img.caption} class="w-full bg-neutral-100 border border-neutral-200" />
            <figcaption class="flex justify-between text-sm text-neutral-500 italic">
                <span>{img.caption}</span>
                <span class="not-italic font-mono text-xs uppercase tracking-widest text-neutral-300">{img.intent}</span>
            </figcaption>
        </figure>
    {/each}
</section>
