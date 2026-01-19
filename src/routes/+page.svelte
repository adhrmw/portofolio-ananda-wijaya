<script>
    import ArrowLink from '$lib/components/ArrowLink.svelte';
    import Badge from '$lib/components/Badge.svelte';
    import ProfileHeader from '$lib/components/ProfileHeader.svelte';
    import { profile } from '$lib/data/profile';
    import { story } from '$lib/data/story';

</script>


<!-- Hero Content Area -->
<div class="flex flex-col">
    <!-- Headline Section -->
    <div class="px-6 py-16 md:py-24 border-b border-neutral-200">
        <h1 class="text-5xl md:text-7xl lg:text-8xl font-black leading-[0.9] tracking-tighter text-ink-dark max-w-4xl">
            The Art of <br/>
            <span class="highlight-marker">Making Decisions</span>
            <span>Under Constraints.</span>
        </h1>
    </div>

    <!-- Editorial Grid Columns -->
    <div class="flex flex-col md:flex-row">
        <!-- Left Column: The "Story" (Deck) -->
        <div class="w-full md:w-2/3 p-6 md:p-10 border-b md:border-b-0 md:border-r border-neutral-200 flex flex-col justify-between gap-12">
            <div class="space-y-6 max-w-prose">
                <p class="text-xl md:text-2xl font-normal leading-relaxed text-neutral-800">
                     <span class="border-b-2 border-primary">Ananda</span> is {story.headline.replace('Ananda is ', '')}
                </p>
                <p class="text-base text-neutral-500 leading-relaxed">
                    {story.home}
                </p>
            </div>
            <div class="flex items-center gap-4 mt-auto pt-8">
                <ArrowLink href="/manifesto">Read Manifesto</ArrowLink>
            </div>
        </div>

        <!-- Right Column: Meta Data & Profile -->
        <div class="w-full md:w-1/3 flex flex-col bg-neutral-50/50">
            <!-- Profile Header Block -->
            <div class="p-6 border-b border-neutral-200">
                <ProfileHeader />
            </div>

            <!-- Chips / Status Block -->
            <div class="p-6 flex-1 flex flex-col gap-6">
                <div>
                    <p class="text-xs font-bold text-neutral-400 uppercase tracking-widest mb-4">Current Status</p>
                    <div class="flex items-center gap-3">
                        <span class="relative flex h-3 w-3">
                            <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                            <span class="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
                        </span>
                        <span class="text-sm font-medium text-ink-dark">Open for opportunities</span>
                    </div>
                </div>
                <div>
                    <p class="text-xs font-bold text-neutral-400 uppercase tracking-widest mb-4">Focus Areas</p>
                    <div class="flex flex-wrap gap-2">
                        {#each profile.focusAreas as area}
                            <Badge label={area} />
                        {/each}
                    </div>
                </div>
            </div>

            <!-- Bottom Action -->
            <div class="mt-auto p-6 border-t border-neutral-200">
                <p class="text-xs text-neutral-400 mb-2">Reading time: 2 min</p>
                <div class="flex items-center justify-between">
                    <span class="text-xs font-mono text-neutral-500">v.1.0.0</span>
                    <span class="material-symbols-outlined text-neutral-400 text-lg">copyright</span>
                </div>
            </div>
        </div>
    </div>


</div>
