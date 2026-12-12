<script lang="ts">
    import { base } from '$app/paths';
    import { title, type ProfileEntry } from '@data/skills';
    import * as projects from '@data/projects';
    import * as experiences from '@data/experience';
    import CommonPage from '$lib/components/CommonPage.svelte';
    import LegalLinks from '@components/Legal/Legal.svelte';
    import Credits from '@components/Credits/Credits.svelte';

    export let data: { skill?: ProfileEntry };
    const href = (to: string) => to.startsWith('/') && !to.startsWith('//') ? `${base}${to}` : to;
    $: related = data.skill ? [
        ...projects.items.filter((item) => item.skills.some((skill) => skill.slug === data.skill?.slug))
            .map((item) => ({ name: item.name, to: `/projects/${item.slug}` })),
        ...experiences.items.filter((item) => item.skills.some((skill) => skill.slug === data.skill?.slug))
            .map((item) => ({ name: item.name, to: `/experience/${item.slug}` }))
    ] : [];
</script>

<CommonPage {title}>
    <div class="detail">
        <a class="link" href={`${base}/skills${data.skill ? `#${data.skill.slug}` : ''}`}>← Zurück zum Profil</a>
        {#if data.skill}
            <article>
                <p class="category">{data.skill.category.name}</p>
                <h2>{data.skill.name}</h2>
                {#if data.skill.context}<p class="context">{data.skill.context}</p>{/if}
                <p class="description">{data.skill.description}</p>
                {#if data.skill.topics?.length}<p class="context">{data.skill.topics.join(' · ')}</p>{/if}
                {#if data.skill.evidence}
                    <a class="link" href={href(data.skill.evidence.to)} target={data.skill.evidence.newTab ? '_blank' : undefined} rel={data.skill.evidence.newTab ? 'noopener noreferrer' : undefined}>
                        {data.skill.evidence.label} <span aria-hidden="true">{data.skill.evidence.newTab ? '↗' : '→'}</span>
                    </a>
                {/if}
            </article>
            {#if related.length}
                <section class="related">
                    <h3>Verwandte Arbeiten und Erfahrungen</h3>
                    {#each related as item (item.to)}<a class="link" href={href(item.to)}>{item.name} →</a>{/each}
                </section>
            {/if}
        {:else}
            <p class="context">Dieser Profileintrag ist nicht mehr verfügbar.</p>
        {/if}
    </div>
</CommonPage>
<LegalLinks />
<Credits />

<style>
    .detail { width: 100%; max-width: 768px; margin: 24px auto 0; box-sizing: border-box; display: flex; flex-direction: column; gap: 26px; }
    article { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; border-top: 1px solid var(--border); padding-top: 22px; }
    h2 { margin: 0; font-size: 25px; font-weight: 500; line-height: 1.4; color: var(--text); letter-spacing: -.025em; overflow-wrap: anywhere; }
    .category, .context { margin: 0; font-size: 12px; line-height: 1.65; color: var(--accent-text); }
    .category { text-transform: uppercase; letter-spacing: .1em; }
    .description { margin: 0; max-width: 76ch; font-size: 15px; line-height: 1.85; color: var(--text); opacity: .85; }
    .link { align-self: flex-start; color: var(--accent-text); font-size: 13px; text-decoration: underline; text-decoration-color: var(--border); text-underline-offset: 3px; }
    .link:hover, .link:focus-visible { color: var(--text); text-decoration-color: currentColor; }
    .link:focus-visible { outline: 2px solid var(--text); outline-offset: 4px; }
    .related { display: flex; flex-direction: column; gap: 12px; border-top: 1px solid var(--border); padding-top: 20px; }
    .related h3 { margin: 0; font-size: 16px; font-weight: 500; color: var(--text); }
    @media (max-width: 600px) { .detail { margin-top: 16px; } h2 { font-size: 21px; } }
</style>
