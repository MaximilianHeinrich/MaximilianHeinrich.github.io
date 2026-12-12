<script lang="ts">
    import { base } from '$app/paths';
    import { t } from 'svelte-i18n';
    import type { PortfolioProject } from '$lib/data/projects';

    export let project: PortfolioProject;

    function formatYear(period: PortfolioProject['period']): string {
        const from = period.from.getFullYear();
        const to = period.to?.getFullYear();
        return to !== undefined && to !== from ? `${from}–${to}` : `${from}`;
    }

    $: year = formatYear(project.period);
</script>

<a class="project-card" href={`${base}/projects/${project.slug}`}>
    <div class="meta">
        <span class="category">{$t(project.type)}</span>
        <span class="year">{year}</span>
    </div>

    <header>
        <h2>{$t(project.name)}</h2>
        {#if project.context}
            <p class="context">{project.context}</p>
        {/if}
    </header>

    {#if project.shortDescription}
        <p class="description">{$t(project.shortDescription)}</p>
    {/if}

    {#if project.topics?.length}
        <p class="topics">{project.topics.join(' · ')}</p>
    {/if}

    <div class="card-footer" aria-hidden="true">
        <span>Projekt ansehen</span>
        <svg class="arrow" width="18" height="18" viewBox="0 0 24 24" fill="none"
             stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M4 12h15" />
            <path d="m13 6 6 6-6 6" />
        </svg>
    </div>
</a>

<style>
    .project-card {
        --ease-smooth: cubic-bezier(0.22, 1, 0.36, 1);
        display: flex;
        flex-direction: column;
        gap: 16px;
        width: 100%;
        box-sizing: border-box;
        padding: 26px;
        border: 1px solid var(--border);
        border-radius: 14px;
        background-color: var(--main);
        background-color: color-mix(in srgb, var(--main) 98%, var(--text) 2%);
        color: var(--text);
        text-decoration: none;
        transition: transform 350ms var(--ease-smooth),
            background-color 350ms var(--ease-smooth),
            border-color 350ms var(--ease-smooth);
    }
    .meta {
        display: flex;
        justify-content: space-between;
        align-items: baseline;
        gap: 16px;
        color: var(--accent-text);
        font-size: 11px;
        line-height: 1.5;
    }
    .category { text-transform: uppercase; letter-spacing: 0.12em; }
    .year { white-space: nowrap; font-variant-numeric: tabular-nums; }
    header { display: flex; flex-direction: column; gap: 5px; }
    h2 {
        margin: 0;
        font-family: var(--title-f);
        font-size: clamp(20px, 3vw, 25px);
        font-weight: 500;
        line-height: 1.35;
        letter-spacing: -0.015em;
        overflow-wrap: anywhere;
        color: var(--text);
    }
    .context, .description, .topics { margin: 0; }
    .context { color: var(--accent-text); font-size: 12px; line-height: 1.6; }
    .description { font-size: 14px; line-height: 1.8; color: var(--text); opacity: 0.85; }
    .topics { font-size: 12px; line-height: 1.7; color: var(--accent-text); }
    .card-footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        margin-top: 2px;
        padding-top: 15px;
        border-top: 1px solid var(--border);
        color: var(--accent-text);
        font-size: 12px;
        transition: color 350ms var(--ease-smooth);
    }
    .arrow { flex-shrink: 0; transition: transform 350ms var(--ease-smooth); }
    .project-card:focus-visible { outline: 2px solid var(--text); outline-offset: 4px; }
    .project-card:focus-visible .card-footer { color: var(--text); }
    @media (hover: hover) and (pointer: fine) {
        .project-card:hover {
            transform: translateY(-2px);
            background-color: color-mix(in srgb, var(--main) 95%, var(--text) 5%);
            border-color: color-mix(in srgb, var(--border) 70%, var(--text) 30%);
        }
        .project-card:hover .card-footer { color: var(--text); }
        .project-card:hover .arrow { transform: translateX(5px); }
    }
    @media (max-width: 600px) {
        .project-card { padding: 18px; gap: 14px; }
        .meta { gap: 10px; }
    }
    @media (prefers-reduced-motion: reduce) {
        .project-card, .arrow, .card-footer { transition: none; }
        .project-card:hover, .project-card:hover .arrow { transform: none; }
    }
</style>
