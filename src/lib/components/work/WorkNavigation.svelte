<script lang="ts">
    import ArrowLink from "$lib/components/ArrowLink.svelte";

    export let activeSection: string = '';
    export let menuItems: { id: string; label: string; exists: boolean }[] = [];

    function scrollToSection(id: string) {
        const el = document.getElementById(id);
        if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
            activeSection = id; 
        }
    }
</script>

<nav class="lg:sticky lg:top-32 flex lg:flex-col overflow-x-auto no-scrollbar lg:items-start whitespace-nowrap">
    {#each menuItems as item}
       <button 
           on:click={() => scrollToSection(item.id)}
           class="text-sm font-bold tracking-widest uppercase transition-colors duration-200 p-6
                  {activeSection === item.id ? ' bg-primary w-full text-start' : 'text-neutral-400 hover:text-neutral-900 w-full text-start'}"
       >
           {item.label}
       </button>
    {/each}
</nav>
