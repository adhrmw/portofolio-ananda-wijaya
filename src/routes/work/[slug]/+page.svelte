<script lang="ts">
    import type { PageData } from './$types';
    import ArrowLink from "$lib/components/ArrowLink.svelte";
    import WorkNavigation from '$lib/components/work/WorkNavigation.svelte';
    import WorkHeader from '$lib/components/work/WorkHeader.svelte';
    import WorkProblem from '$lib/components/work/WorkProblem.svelte';
    import WorkConstraints from '$lib/components/work/WorkConstraints.svelte';
    import WorkDecisions from '$lib/components/work/WorkDecisions.svelte';
    import WorkApproach from '$lib/components/work/WorkApproach.svelte';
    import WorkOutcomes from '$lib/components/work/WorkOutcomes.svelte';
    import WorkReflection from '$lib/components/work/WorkReflection.svelte';
    import WorkVisuals from '$lib/components/work/WorkVisuals.svelte';

    export let data: PageData;
    $: work = data.work;

    // Active section tracking for sticky menu
    let activeSection = '';
    
    // Dynamic Menu Items
    $: menuItems = [
        { id: 'problem', label: 'The Problem', exists: !!work.problem },
        { id: 'constraints', label: 'Constraints', exists: !!work.constraints?.length },
        { id: 'decisions', label: 'Key Decisions', exists: !!work.keyDecisions?.length },
        { id: 'approach', label: 'The Approach', exists: !!work.approach },
        { id: 'outcomes', label: 'Outcomes', exists: !!work.outcomes?.length },
        { id: 'reflection', label: 'Reflection', exists: !!work.reflection },
        { id: 'visuals', label: 'Visuals', exists: !!work.images?.length },
    ].filter(item => item.exists);

</script>

<div class="min-h-screen bg-white">
    <!-- Header -->
    <WorkHeader {work} />

    <div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 relative">
        <div class="col-span-3">
           <WorkNavigation {menuItems} bind:activeSection /> 
        </div>
        <div class="col-span-9 p-6 space-y-24 border-l border-neutral-200 md:space-y-12">
            {#if work.problem}
                <WorkProblem content={work.problem} />
            {/if}

            {#if work.constraints && work.constraints.length > 0}
                <WorkConstraints constraints={work.constraints} />
            {/if}

            {#if work.keyDecisions && work.keyDecisions.length > 0}
                <WorkDecisions decisions={work.keyDecisions} />
            {/if}

            {#if work.approach}
                <WorkApproach content={work.approach} />
            {/if}

            {#if work.outcomes && work.outcomes.length > 0}
                <WorkOutcomes outcomes={work.outcomes} />
            {/if}

            {#if work.reflection}
                <WorkReflection content={work.reflection} />
            {/if}

            {#if work.images && work.images.length > 0}
                <WorkVisuals images={work.images} />
            {/if}

            <div class="pt-8 lg:hidden border-t border-neutral-100">
                 <ArrowLink href="/">All Work</ArrowLink>
            </div>
        </div>
        
    </div>
</div>
