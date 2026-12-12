<script lang="ts">
    import { base } from '$app/paths';
    import { data } from '@data/resume';
    import CommonPage from '$lib/components/CommonPage.svelte';
    import LegalLinks from '@components/Legal/Legal.svelte';
    import Credits from '@components/Credits/Credits.svelte';
    import { name, lastName } from '@data/home';

    // resume.ts currently exports a relative path starting with './pdf/'.
    // Resolve from the app base so /resume and /resume/ work identically.
    const pdfUrl = data ? `${base}/${data.replace(/^\.?\//, '')}` : '';
</script>

<CommonPage title="nav.resume">
    <div class="resume-content">
        <p class="introduction">Eine kompakte Übersicht meines Bildungswegs und meiner bisherigen Erfahrungen.</p>

        {#if pdfUrl}
            <article class="document-card" aria-labelledby="document-title">
                <header class="document-header">
                    <div class="document-icon" aria-hidden="true">
                        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                            <path d="M14 2v6h6M8 13h8M8 17h8" />
                        </svg>
                    </div>
                    <div class="document-heading">
                        <p class="eyebrow">Bewerbungsunterlagen</p>
                        <h2 id="document-title">Lebenslauf</h2>
                        <p class="author">{name} {lastName}</p>
                    </div>
                </header>

                <dl class="metadata">
                    <div><dt>Format</dt><dd>PDF</dd></div>
                    <div><dt>Sprache</dt><dd>Deutsch</dd></div>
                </dl>

                <footer class="document-actions">
                    <a class="download" href={pdfUrl} download>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                            <path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4" />
                        </svg>
                        <span>Lebenslauf herunterladen</span>
                    </a>
                    <a class="preview" href={pdfUrl} target="_blank" rel="noopener noreferrer">
                        <span>PDF öffnen</span>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                            <path d="M7 17 17 7M7 7h10v10" />
                        </svg>
                        <span class="sr-only"> (neuer Tab)</span>
                    </a>
                </footer>
            </article>
        {:else}
            <p class="empty">Derzeit ist kein Lebenslauf zum Download verfügbar.</p>
        {/if}
    </div>
</CommonPage>

<LegalLinks />
<Credits />

<style>
    .resume-content {
        display: flex;
        flex-direction: column;
        gap: 20px;
        width: 100%;
        max-width: 768px;
        margin: 24px auto 0;
        box-sizing: border-box;
        padding-bottom: 48px;
    }
    .introduction { margin: 0 0 8px; color: var(--accent-text); font-size: 14px; line-height: 1.75; }
    .document-card {
        --ease-smooth: cubic-bezier(0.22, 1, 0.36, 1);
        display: flex;
        flex-direction: column;
        gap: 20px;
        width: 100%;
        box-sizing: border-box;
        padding: 26px;
        border: 1px solid var(--border);
        border-radius: 14px;
        background-color: var(--main);
        background-color: color-mix(in srgb, var(--main) 98%, var(--main-text) 2%);
        color: var(--main-text);
    }
    .document-header { display: flex; align-items: flex-start; gap: 16px; }
    .document-icon {
        width: 52px;
        height: 52px;
        flex: 0 0 52px;
        display: grid;
        place-items: center;
        border: 1px solid var(--border);
        border-radius: 10px;
        color: var(--accent-text);
        background-color: var(--main);
    }
    .document-heading { display: flex; flex-direction: column; gap: 5px; min-width: 0; }
    .eyebrow { color: var(--accent-text); font-size: 11px; letter-spacing: 0.12em; text-transform: uppercase; line-height: 1.5; }
    h2 { margin: 0; font-family: var(--title-f); font-size: 23px; font-weight: 500; line-height: 1.35; letter-spacing: -0.015em; }
    .author { color: var(--accent-text); font-size: 12px; line-height: 1.6; overflow-wrap: anywhere; }
    .metadata {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 16px;
        margin: 0;
        padding-top: 16px;
        border-top: 1px solid var(--border);
    }
    dt { font-size: 10px; text-transform: uppercase; letter-spacing: 0.08em; color: var(--accent-text); line-height: 1.5; }
    dd { margin: 5px 0 0; font-size: 13px; line-height: 1.5; }
    .document-actions { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px 20px; padding-top: 14px; border-top: 1px solid var(--border); }
    .document-actions a {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        min-height: 34px;
        font-size: 13px;
        line-height: 1.5;
        color: var(--accent-text);
        text-decoration: none;
        transition: color 350ms var(--ease-smooth);
    }
    .document-actions .download { color: var(--main-text); }
    .document-actions a:hover { color: var(--main-text); text-decoration: underline; text-underline-offset: 4px; }
    .document-actions a:focus-visible { outline: 2px solid currentColor; outline-offset: 4px; }
    .document-actions svg { flex-shrink: 0; transition: transform 350ms var(--ease-smooth); }
    @media (hover: hover) and (pointer: fine) {
        .download:hover svg { transform: translateY(2px); }
        .preview:hover svg { transform: translate(2px, -2px); }
    }
    .sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }
    .empty { color: var(--accent-text); font-size: 14px; line-height: 1.7; }
    @media (max-width: 600px) {
        .resume-content { margin-top: 16px; gap: 16px; }
        .document-card { padding: 18px; gap: 16px; }
        .document-icon { width: 42px; height: 42px; flex-basis: 42px; }
        .document-header { gap: 12px; }
        h2 { font-size: 20px; }
        .document-actions { justify-content: flex-start; }
    }
    @media (prefers-reduced-motion: no-preference) {
        .document-card { animation: reveal 500ms cubic-bezier(0.22, 1, 0.36, 1) both; }
    }
    @keyframes reveal {
        from { opacity: 0; transform: translateY(8px); }
        to { opacity: 1; transform: translateY(0); }
    }
    @media (prefers-reduced-motion: reduce) {
        .document-actions a, .document-actions svg { transition: none; }
        .download:hover svg, .preview:hover svg { transform: none; }
    }
</style>
