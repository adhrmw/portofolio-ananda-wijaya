<script lang="ts">
    export let href: string = '#';
    export let className: string = '';
</script>

<a 
    class="group flex items-center gap-2 text-sm font-bold uppercase tracking-wide hover:underline decoration-primary decoration-2 underline-offset-4 {className}" 
    {href}
>
    <slot />
    <span class="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform">arrow_forward</span>
</a>
