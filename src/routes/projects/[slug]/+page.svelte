<script lang="ts">
    import { base } from '$app/paths';
    import { t } from 'svelte-i18n';
    import type { PortfolioProject } from '$lib/data/projects';
    import Markdown from '$lib/components/Markdown.svelte';
    import TabTitle from '$lib/components/TabTitle.svelte';
    import LegalLinks from '@components/Legal/Legal.svelte';
    import Credits from '@components/Credits/Credits.svelte';

    export let data: { project?: PortfolioProject };

    $: project = data.project;
    $: links = (project?.links ?? []).filter((link) => link.to.trim().length > 0);
    $: pageTitle = project ? $t(project.name) : $t('nav.projects');
</script>

<TabTitle title={pageTitle} />

<div class="detail-shell">
    <div class="detail-content">
        <a class="back-link" href={`${base}/projects`}><span aria-hidden="true">←</span> Alle Projekte</a>
        {#if project}
            <header class="detail-header">
                <p class="eyebrow">{$t(project.type)} · {project.period.from.getFullYear()}</p>
                <h1>{$t(project.name)}</h1>
                {#if project.context}<p class="context">{project.context}</p>{/if}
            </header>

            {#if project.description.trim()}
                <div class="markdown-content">
                    {#key project.slug}
                        <Markdown content={project.description} />
                    {/key}
                </div>
            {:else if project.shortDescription}
                <p class="fallback-description">{$t(project.shortDescription)}</p>
            {/if}

            {#if links.length > 0}
                <section class="documents" aria-label="Weiterführende Dokumente">
                    {#each links as link}
                        <a href={link.to} target={link.newTab ? '_blank' : undefined}
                           rel={link.newTab ? 'noopener noreferrer' : undefined}>
                            {link.label}{#if link.newTab}<span aria-hidden="true"> ↗</span>{/if}
                        </a>
                    {/each}
                </section>
            {/if}
        {:else}
            <p>Der Eintrag konnte nicht geladen werden.</p>
        {/if}
    </div>
</div>

<LegalLinks />
<Credits />

<style>
    .detail-shell { flex: 1; width: 100%; box-sizing: border-box; padding: 48px 24px; }
    .detail-content { display: flex; flex-direction: column; gap: 24px; width: 100%; max-width: 768px; margin: 0 auto; }
    .back-link, .documents a { color: var(--accent-text); font-size: 13px; text-decoration: none; transition: color 250ms ease; }
    .back-link { align-self: flex-start; }
    .back-link:hover, .documents a:hover { color: var(--text); text-decoration: underline; }
    .back-link:focus-visible, .documents a:focus-visible { outline: 2px solid var(--text); outline-offset: 4px; }
    .detail-header { display: flex; flex-direction: column; gap: 9px; padding-bottom: 20px; border-bottom: 1px solid var(--border); }
    .eyebrow, .context { margin: 0; color: var(--accent-text); line-height: 1.6; }
    .eyebrow { font-size: 11px; text-transform: uppercase; letter-spacing: 0.12em; }
    .context { font-size: 13px; }
    h1 { font-family: var(--title-f); font-size: clamp(27px, 4.5vw, 38px); line-height: 1.25; font-weight: 500; margin: 0; overflow-wrap: anywhere; color: var(--text); }
    .markdown-content, .fallback-description { font-size: 15px; line-height: 1.85; min-width: 0; overflow-wrap: anywhere; }
    .markdown-content :global(img) { max-width: 100%; height: auto; }
    .markdown-content :global(pre) { max-width: 100%; overflow-x: auto; }
    .documents { display: flex; flex-wrap: wrap; gap: 16px; padding-top: 18px; border-top: 1px solid var(--border); }
    @media (max-width: 600px) { .detail-shell { padding: 24px 12px; } .detail-content { gap: 20px; } }
    @media (prefers-reduced-motion: reduce) { .back-link, .documents a { transition: none; } }
</style>
