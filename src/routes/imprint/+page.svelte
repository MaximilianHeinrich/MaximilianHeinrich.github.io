<script lang="ts">
    import MainTitle from '$lib/components/MainTitle/MainTitle.svelte';
    import { titleSuffix } from '@data/app';
    import { useTitle } from '$lib/utils/helpers';
    import LegalLinks from '@components/Legal/Legal.svelte';
    import Credits from '@components/Credits/Credits.svelte';

    const title = 'Impressum';
    const contact = {
        name: 'Maximilian Andreas Heinrich',
        street: 'Lessingstraße 11',
        city: '86343 Königsbrunn',
        phone: '+49 8231 6093861',
        email: 'kontakt@maximilianheinrich.com',
        source: 'https://www.e-recht24.de'
    };
</script>

<svelte:head>
    <title>{useTitle(title, titleSuffix)}</title>
</svelte:head>

<div class="flex-1 col gap-5 px-2 sm:px-4 md:px-6 py-4 sm:py-8 md:py-12">
    <MainTitle>{title}</MainTitle>
    <div class="col gap-5 flex-1">
        <div class="legal-content">
            <section aria-labelledby="operator-title">
                <h2 id="operator-title">Angaben zum Betreiber</h2>
                <address>
                    {contact.name}<br />
                    {contact.street}<br />
                    {contact.city}
                </address>
            </section>

            <section aria-labelledby="contact-title">
                <h2 id="contact-title">Kontakt</h2>
                <dl class="contact-details">
                    <div>
                        <dt>Telefon</dt>
                        <dd><a href={`tel:${contact.phone.replace(/\s/g, '')}`}>{contact.phone}</a></dd>
                    </div>
                    <div>
                        <dt>E-Mail</dt>
                        <dd><a href={`mailto:${contact.email}`}>{contact.email}</a></dd>
                    </div>
                </dl>
            </section>

            <p class="source">Quelle: <a href={contact.source} target="_blank" rel="noopener noreferrer">e-recht24.de <span aria-hidden="true">↗</span></a></p>
        </div>
    </div>
</div>

<LegalLinks />
<Credits />

<style>
    .legal-content {
        display: flex;
        flex-direction: column;
        gap: 30px;
        width: 100%;
        max-width: 768px;
        box-sizing: border-box;
        margin: 24px auto 0;
        padding-bottom: 48px;
        font-size: 15px;
        line-height: 1.8;
        letter-spacing: 0.015em;
        color: var(--tertiary-text);
    }
    section { min-width: 0; }
    h2 {
        margin: 0 0 16px;
        padding-bottom: 10px;
        border-bottom: 1px solid var(--border);
        color: var(--main-text);
        font-family: var(--title-f);
        font-size: 21px;
        font-weight: 500;
        line-height: 1.4;
        letter-spacing: 0;
    }
    address { font-style: normal; }
    .contact-details { display: flex; flex-direction: column; gap: 12px; margin: 0; }
    .contact-details > div { display: grid; grid-template-columns: 90px minmax(0, 1fr); gap: 12px; }
    dt { color: var(--accent-text); }
    dd { margin: 0; min-width: 0; overflow-wrap: anywhere; }
    a {
        color: inherit;
        text-decoration: underline;
        text-decoration-color: var(--border-hover);
        text-underline-offset: 3px;
        transition: color 250ms ease, text-decoration-color 250ms ease;
    }
    a:hover { color: var(--main-text); text-decoration-color: currentColor; }
    a:focus-visible { outline: 2px solid currentColor; outline-offset: 4px; }
    .source { margin: 0; color: var(--accent-text); font-size: 12px; line-height: 1.7; }
    @media (max-width: 600px) {
        .legal-content { margin-top: 16px; gap: 24px; padding: 0 8px 48px; }
        h2 { font-size: 19px; }
        .contact-details > div { grid-template-columns: minmax(0, 1fr); gap: 2px; }
    }
    @media (prefers-reduced-motion: no-preference) {
        .legal-content { animation: reveal 500ms cubic-bezier(0.22, 1, 0.36, 1) both; }
    }
    @keyframes reveal {
        from { opacity: 0; transform: translateY(8px); }
        to { opacity: 1; transform: translateY(0); }
    }
    @media (prefers-reduced-motion: reduce) { a { transition: none; } }
</style>
