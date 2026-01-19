<script lang="ts">
    import { profile } from '$lib/data/profile';
</script>

<div class="flex flex-row items-center gap-4">
    <div 
        class="h-16 w-16 rounded-full bg-cover bg-center border border-neutral-200 grayscale hover:grayscale-0 transition-all duration-300" 
        role="img"
        aria-label="Portrait of {profile.name}"
        style="background-image: url('{profile.avatarUrl}');">
    </div>
    <div class="flex flex-col">
        <span class="text-sm font-bold text-ink-dark uppercase tracking-wider">{profile.name}</span>
        <span class="text-xs text-neutral-500 mt-1">Based in {profile.location}</span>
    </div>
</div>
