<script lang="ts">
    import { base } from '$app/paths';
    import { title, groupByCategory } from '@data/skills';
    import { resolveAsset, isDark } from '$lib/data/assets';
    import CommonPage from '$lib/components/CommonPage.svelte';
    import LegalLinks from '@components/Legal/Legal.svelte';
    import Credits from '@components/Credits/Credits.svelte';

    const groups = groupByCategory();
    const href = (to: string) => to.startsWith('/') && !to.startsWith('//') ? `${base}${to}` : to;
</script>

<CommonPage {title}>
    <div class="profile">
        <p class="introduction">
            Meine fachlichen Interessen und bisherigen Erfahrungen mit besonderem Schwerpunkt auf Recht und Wirtschaft.
        </p>

        {#each groups as group, index (group.category.slug)}
            <section id={`section-${group.category.slug}`} aria-labelledby={`heading-${group.category.slug}`}>
                <header class="section-heading">
                    <span class="number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                    <span class="dash" aria-hidden="true">—</span>
                    <h2 id={`heading-${group.category.slug}`}>{group.category.name}</h2>
                </header>

                {#if group.category.slug === 'tools'}
                    <ul class="tools">
                        {#each group.items as item (item.slug)}
                            <li id={item.slug}>
                                <img src={resolveAsset(item.logo, $isDark)} alt="" class:invert={$isDark && !!item.monochromeIcon} />
                                <span>{item.name}</span>
                            </li>
                        {/each}
                    </ul>
                {:else}
                    <div class="entries" class:compact={group.category.slug !== 'law'}>
                        {#each group.items as item (item.slug)}
                            <article id={item.slug} class="entry">
                                <h3>{item.name}</h3>
                                {#if item.context}<p class="context">{item.context}</p>{/if}
                                <p class="description">{item.description}</p>
                                {#if item.topics?.length}
                                    <p class="topics">{item.topics.join(' · ')}</p>
                                {/if}
                                {#if item.evidence}
                                    <a class="evidence" href={href(item.evidence.to)} target={item.evidence.newTab ? '_blank' : undefined} rel={item.evidence.newTab ? 'noopener noreferrer' : undefined}>
                                        {item.evidence.label}<span aria-hidden="true">{item.evidence.newTab ? '↗' : '→'}</span>
                                    </a>
                                {/if}
                            </article>
                        {/each}
                    </div>
                {/if}
            </section>
        {/each}
    </div>
</CommonPage>

<LegalLinks />
<Credits />

<style>
    .profile {
        --ease-smooth: cubic-bezier(0.22, 1, 0.36, 1);
        width: 100%; max-width: 768px; margin: 24px auto 0;
        box-sizing: border-box; display: flex; flex-direction: column; gap: 42px;
    }
    .introduction { margin: 0; max-width: 64ch; color: var(--accent-text); font-size: 15px; line-height: 1.8; }
    section { min-width: 0; scroll-margin-top: 24px; }
    .section-heading {
        display: flex; align-items: baseline; gap: 10px;
        padding-bottom: 13px; margin-bottom: 22px; border-bottom: 1px solid var(--border);
    }
    .section-heading h2 { margin: 0; font-size: 22px; font-weight: 500; line-height: 1.35; letter-spacing: -.025em; color: var(--text); }
    .number { font-size: 12px; font-variant-numeric: tabular-nums; color: var(--accent-text); }
    .dash { color: var(--accent-text); font-size: 14px; }
    .entries { display: flex; flex-direction: column; gap: 25px; }
    .entries.compact { gap: 20px; }
    .entry { display: flex; flex-direction: column; align-items: flex-start; gap: 6px; min-width: 0; scroll-margin-top: 24px; }
    .entry h3 { margin: 0; font-size: 17px; font-weight: 500; line-height: 1.45; color: var(--text); }
    .description { margin: 0; max-width: 76ch; font-size: 14px; line-height: 1.85; color: var(--text); opacity: .85; overflow-wrap: anywhere; }
    .context, .topics { margin: 0; font-size: 12px; line-height: 1.65; color: var(--accent-text); }
    .topics { margin-top: 2px; }
    .evidence { display: inline-flex; align-items: baseline; gap: 7px; color: var(--accent-text); text-decoration: underline; text-underline-offset: 3px; text-decoration-color: var(--border); font-size: 12px; line-height: 1.6; margin-top: 3px; transition: color 350ms var(--ease-smooth), text-decoration-color 350ms var(--ease-smooth); }
    .evidence span { display: inline-block; transition: transform 350ms var(--ease-smooth); }
    .evidence:hover, .evidence:focus-visible { color: var(--text); text-decoration-color: currentColor; }
    .evidence:hover span { transform: translateX(2px); }
    .evidence:focus-visible { outline: 2px solid var(--text); outline-offset: 4px; }
    .tools { margin: 0; padding: 0; list-style: none; display: flex; flex-wrap: wrap; gap: 24px 30px; }
    .tools li { display: flex; align-items: center; gap: 9px; font-size: 13px; line-height: 1.5; color: var(--text); }
    .tools img { display: block; width: 23px; height: 23px; object-fit: contain; opacity: .85; filter: grayscale(1); }
    .tools img.invert { filter: grayscale(1) invert(1); }
    @media (prefers-reduced-motion: no-preference) {
        .profile { animation: reveal 450ms var(--ease-smooth) backwards; }
    }
    @keyframes reveal { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
    @media (max-width: 600px) {
        .profile { margin-top: 16px; gap: 34px; }
        .section-heading { gap: 8px; margin-bottom: 18px; }
        .section-heading h2 { font-size: 19px; }
        .entries { gap: 22px; }
        .entry h3 { font-size: 16px; }
        .tools { gap: 18px 22px; }
    }
    @media (prefers-reduced-motion: reduce) { .evidence, .evidence span { transition: none; } .evidence:hover span { transform: none; } }
</style>
