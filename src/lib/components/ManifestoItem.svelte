<script lang="ts">
    export let number: string;
    export let title: string;
    export let body: string;
</script>

<div class="flex flex-col gap-2">
    <span class="text-xs font-bold text-neutral-400 uppercase tracking-widest">{number}</span>
    <h3 class="text-2xl font-bold text-ink-dark">{title}</h3>
    <p class="text-neutral-700 text-lg leading-relaxed">
        {body}
    </p>
</div>
