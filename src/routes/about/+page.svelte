<script>
    import ArrowLink from '$lib/components/ArrowLink.svelte';
    import Badge from '$lib/components/Badge.svelte';
    import ProfileHeader from '$lib/components/ProfileHeader.svelte';
    import ExperienceItem from '$lib/components/ExperienceItem.svelte';
    import { profile } from '$lib/data/profile';
    import { story } from '$lib/data/story';
    import { experience } from '$lib/data/experience';
</script>


<section class="flex flex-col px-6 py-20 md:py-32 border-b border-neutral-200 bg-white">
    <div class="max-w-6xl w-full mx-auto flex flex-col gap-12">
        <!-- Hero Title -->
        <div>
            <h1 class="text-ink-dark text-5xl md:text-8xl font-black leading-[0.9] tracking-tighter">
                Crafting <br/> <span class="highlight-marker">Clarity.</span>
            </h1>
        </div>
    </div>
</section>

<section>
    <!-- Blended Profile & Status Section -->
    <div class="flex flex-col justify-between md:flex-row md:items-end gap-8 md:gap-16 bg-neutral-50 p-10 md:p-12 border-b border-neutral-200">
        <!-- Profile -->
        <div class="flex items-center gap-4">
            <ProfileHeader />
        </div>

        <!-- Status -->
        <div class="flex flex-col gap-2">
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
        </div>

        <!-- Tags -->
        
    </div>
</section>

<section class="flex flex-col grow min-h-[50vh]">
    <div class="w-full max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 md:divide-x divide-neutral-200">
        
        <div class="flex flex-col gap-8 p-6 md:p-12">
            <h2 class="text-xs font-bold text-neutral-400 uppercase tracking-widest sticky top-24">The Story</h2>
            <div class="space-y-6 text-lg text-neutral-800 leading-relaxed max-w-prose">
                <p class="text-xl font-medium text-black">
                    {story.headline}
                </p>
                <p class="flex flex-col gap-2 text-neutral-600 text-base">
                    <span>{story.body}</span>
                    <span>{story.bodyTwo}</span>
                    <span>{story.bodyThree}</span>
                </p>
            </div>
            <h2 class="text-xs font-bold text-neutral-400 uppercase tracking-widest sticky top-24">Focus Areas</h2>
            <div class="flex flex-col gap-2">
                <div class="flex flex-wrap gap-2">
                    {#each profile.focusAreas as area}
                        <Badge label={area} />
                    {/each}
                </div>
            </div>            
            <div class="pt-8">
                <ArrowLink href="/contact">Let's Work Together</ArrowLink>
            </div>
        </div>

        <div class="flex flex-col relative">
             <h2 class="text-xs font-bold text-neutral-400 uppercase tracking-widest sticky top-0 md:top-0 px-6 md:px-12 py-6 md:py-12 bg-white z-10 border-b md:border-none border-neutral-100">
                Experience
             </h2>
            
            <div class="flex flex-col">
                {#each experience as role}
                    <div class="border-b border-neutral-200 last:border-0">
                         <ExperienceItem data={role} />
                    </div>
                {/each}
            </div>
        </div>

    </div>
</section>
