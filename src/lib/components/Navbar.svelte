<script lang="ts">
    import { page } from '$app/stores';
    import { onMount } from 'svelte';

    const navItems = [
        { href: '/about', label: 'About' },
        { href: '/work', label: 'Work' },
        { href: '/contact', label: 'Contact' },
    ];

    let isMenuOpen = false;
    let currentDate = '';

    function getOrdinalSuffix(day: number) {
        if (day > 3 && day < 21) return 'th';
        switch (day % 10) {
            case 1:  return "st";
            case 2:  return "nd";
            case 3:  return "rd";
            default: return "th";
        }
    }

    function formatDate(date: Date) {
        const weekday = date.toLocaleDateString('en-US', { weekday: 'long' });
        const month = date.toLocaleDateString('en-US', { month: 'long' });
        const day = date.getDate();
        const suffix = getOrdinalSuffix(day);
        return `${weekday}, ${month} ${day}${suffix}`;
    }

    onMount(() => {
        currentDate = formatDate(new Date());
    });
</script>

<header class="flex flex-col sticky top-0 z-50 w-full">
    <div class="flex items-center justify-between px-6 py-5 border-b border-neutral-200 bg-white z-20 relative">
        <div class="flex items-center gap-2">
            <div class="w-8 h-8 flex items-center justify-center bg-primary rounded-full text-ink">
                <a href="/" class="font-serif font-bold italic text-lg">AW</a>
            </div>
        </div>
        <nav class="hidden sm:flex items-center gap-8">
            {#each navItems as item}
                <a class="text-sm font-medium hover:bg-primary/50 px-2 py-1 transition-colors" href={item.href}>
                    {item.label}
                </a>
            {/each}
        </nav>
        <button class="sm:hidden p-2" on:click={() => isMenuOpen = !isMenuOpen}>
            <span class="material-symbols-outlined">{isMenuOpen ? 'close' : 'menu'}</span>
        </button>
    </div>

    <!-- Mobile Menu -->
    {#if isMenuOpen}
        <div class="sm:hidden absolute top-full left-0 w-full bg-white border-b border-neutral-200 py-4 px-6 flex flex-col gap-4 z-10 shadow-lg animate-in slide-in-from-top-2">
            {#each navItems as item}
                <a 
                    class="text-sm font-medium py-2 border-b border-dashed border-neutral-200 last:border-0 hover:text-primary transition-colors" 
                    href={item.href}
                    on:click={() => isMenuOpen = false}
                >
                    {item.label}
                </a>
            {/each}
        </div>
    {/if}

    <div class="w-full border-b border-neutral-200 py-2 flex justify-center bg-neutral-50">
        <p class="text-neutral-500 text-xs font-medium uppercase tracking-widest">
            {currentDate || 'Loading...'}
        </p>
    </div>
</header>