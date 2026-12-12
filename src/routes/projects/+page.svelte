<script lang="ts">
    import { items, title } from '@data/projects';
    import CommonPage from '$lib/components/CommonPage.svelte';
    import ProjectCard from '$lib/components/ProjectCard/ProjectCard.svelte';
    import LegalLinks from '@components/Legal/Legal.svelte';
    import Credits from '@components/Credits/Credits.svelte';
</script>

<CommonPage {title}>
    <div class="project-list">
        <p class="introduction">Ausgewählte wissenschaftliche und eigenständige Arbeiten.</p>
        {#each items as project, index (project.slug)}
            <div class="project-entry" style:--entry-delay={`${Math.min(index, 4) * 80}ms`}>
                <ProjectCard {project} />
            </div>
        {:else}
            <p class="empty">Derzeit sind keine Arbeiten veröffentlicht.</p>
        {/each}
    </div>
</CommonPage>

<LegalLinks />
<Credits />

<style>
    .project-list {
        display: flex;
        flex-direction: column;
        gap: 20px;
        width: 100%;
        max-width: 768px;
        margin: 24px auto 0;
        box-sizing: border-box;
    }
    .introduction { margin: 0 0 8px; color: var(--accent-text); font-size: 14px; line-height: 1.75; }
    .project-entry { min-width: 0; }
    .empty { color: var(--accent-text); font-size: 14px; }
    @media (prefers-reduced-motion: no-preference) {
        .project-entry { animation: reveal-entry 500ms cubic-bezier(0.22, 1, 0.36, 1) var(--entry-delay) backwards; }
    }
    @keyframes reveal-entry {
        from { opacity: 0; transform: translateY(10px); }
        to { opacity: 1; transform: translateY(0); }
    }
    @media (max-width: 600px) { .project-list { margin-top: 16px; gap: 16px; } }
</style>
