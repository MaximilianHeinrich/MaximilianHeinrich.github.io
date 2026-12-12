<script lang="ts">
	import Icon from '$lib/components/Icon/Icon.svelte';
	import { base } from '$app/paths';
	import { titleSuffix } from '@data/app';
	import { description, lastName, links, name, title } from '@data/home';
	import { useTitle } from '$lib/utils/helpers';
	import { getPlatfromIcon } from '$lib/utils';
	import { Platform } from '$lib/types';
	import LegalLinks from '$lib/components/Legal/Legal.svelte';
	import Credits from '@components/Credits/Credits.svelte';
	import { isLoading, t } from 'svelte-i18n';
</script>

<svelte:head>
	<title>{useTitle(title, titleSuffix)}</title>
</svelte:head>

{#if $isLoading}
	<p class="loading">Wird geladen …</p>
{:else}
	<div class="home">
		<section class="intro" aria-labelledby="home-title">
			<div class="intro-copy">
				<h1 id="home-title" class="home-title">
					<span>{name.split(' ')[0]}</span>
					<span>{name.split(' ').slice(1).join(' ')} {lastName}</span>
				</h1>
				<p class="subtitle">Recht · Wirtschaft · Rechnungswesen</p>
				<p class="description">{$t(description)}</p>
				<div class="social-links">
					{#each links as link}
						<a
							href={link.platform === Platform.Email ? `mailto:${link.link}` : link.link}
							target={link.platform === Platform.Linkedin ? '_blank' : undefined}
							rel={link.platform === Platform.Linkedin ? 'noopener noreferrer' : undefined}
							aria-label={link.platform === Platform.Email ? 'E-Mail' : link.platform === Platform.Linkedin ? 'LinkedIn' : link.platform}
						>
							<Icon icon={getPlatfromIcon(link.platform)} color={'currentColor'} size={'20px'} />
						</a>
					{/each}
				</div>
			</div>
			<div class="portrait">
				<img
					src={`${base}/imgs/portrait-transparent.webp`}
					alt={`Porträt von ${name} ${lastName}`}
					width="1333"
					height="2000"
					loading="eager"
				/>
			</div>
		</section>
	</div>
	<LegalLinks />
	<Credits />
{/if}

<style>
    /* ─────────────────────────────────────
       Layout
       ───────────────────────────────────── */

    .home {
        display: flex;
        flex: 1;
        align-items: center;
        justify-content: center;
        width: 100%;
        box-sizing: border-box;
        padding: 48px 24px 64px;
    }

    .intro {
        display: grid;
        grid-template-columns:
        minmax(0, 1fr)
        clamp(240px, 28vw, 300px);

        align-items: center;
        gap: clamp(32px, 5vw, 64px);

        width: 100%;
        max-width: 1000px;
    }

    .intro-copy {
        min-width: 0;
    }


    /* ─────────────────────────────────────
       Typography
       ───────────────────────────────────── */

    .home-title {
        margin: 0;
        font-family: var(--title-f);
        font-size: clamp(2.4rem, 4vw, 3.5rem);
        font-weight: 900;
        letter-spacing: 0.015em;
        line-height: 1.12;
        color: var(--main-text);
        overflow-wrap: normal;
    }

    .home-title span {
        display: block;
    }

    .subtitle {
        margin: 18px 0 24px;
        color: var(--accent-text);
        font-size: 11px;
        font-weight: 400;
        letter-spacing: 0.15em;
        line-height: 1.6;
        text-transform: uppercase;
    }

    .description {
        margin: 0;
        max-width: 620px;
        color: var(--tertiary-text);
        font-size: 16px;
        line-height: 1.85;
        font-weight: 400;
        letter-spacing: 0.015em;
        white-space: pre-line;
    }


    /* ─────────────────────────────────────
       Social Links
       ───────────────────────────────────── */

    .social-links {
        display: flex;
        align-items: center;
        gap: 16px;
        margin-top: 20px;
    }

    .social-links a {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-width: 28px;
        min-height: 28px;
        color: var(--accent-text);
        text-decoration: none;
        transition: color 250ms ease;
    }

    .social-links a:hover {
        color: var(--main-text);
    }

    .social-links a:focus-visible {
        outline: 2px solid currentColor;
        outline-offset: 4px;
    }


    /* ─────────────────────────────────────
       Portrait
       ───────────────────────────────────── */

    .portrait {
        --portrait-center: #A6A19A;
        --portrait-edge: #68645F;
        --portrait-radius: 12px;
        --portrait-shading: 1;

        position: relative;
        isolation: isolate;
        width: 100%;

        overflow: hidden;
        border-radius: var(--portrait-radius);

        background: radial-gradient(
                ellipse at 45% 35%,
                var(--portrait-center) 0%,
                var(--portrait-edge) 100%
        );

        transition:
                --portrait-center 350ms ease,
                --portrait-edge 350ms ease;
    }

    .portrait img {
        position: relative;
        z-index: 1;

        display: block;
        width: 100%;
        height: auto;

        filter: none;
    }

    .portrait::after {
        content: '';

        position: absolute;
        inset: 0;
        z-index: 2;

        pointer-events: none;

        background: linear-gradient(
                to bottom,
                transparent 75%,
                rgba(0, 0, 0, 0.05) 85%,
                rgba(0, 0, 0, 0.15) 95%,
                rgba(0, 0, 0, 0.25) 100%
        );

        opacity: var(--portrait-shading);

        transition: opacity 350ms ease;
    }


    /* ─────────────────────────────────────
       Light Mode
       ───────────────────────────────────── */

    :global(:root[data-theme='light']) .portrait {
        --portrait-center: #E4E0DB;
        --portrait-edge: #B9B3AB;
        --portrait-shading: 0.4;
    }


    /* ─────────────────────────────────────
       Loading State
       ───────────────────────────────────── */

    .loading {
        margin: auto;
        color: var(--accent-text);
    }


    /* ─────────────────────────────────────
       Responsive Layout
       ───────────────────────────────────── */

    @media (max-width: 767px) {
        .home {
            padding: 32px 22px 64px;
        }

        .intro {
            grid-template-columns: minmax(0, 1fr);
            gap: 28px;
            max-width: 540px;
            text-align: center;
        }

        .portrait {
            grid-row: 1;
            width: 148px;
            margin: 0 auto;
        }

        .home-title {
            font-size: clamp(1.75rem, 6vw, 3rem);
            line-height: 1.15;
        }

        .subtitle {
            margin: 14px 0 20px;
            font-size: 10px;
        }

        .description {
            font-size: 15px;
            line-height: 1.8;
        }

        .social-links {
            justify-content: center;
        }
    }


    /* ─────────────────────────────────────
       Motion
       ───────────────────────────────────── */

    @media (prefers-reduced-motion: no-preference) {
        .intro {
            animation: reveal 500ms
            cubic-bezier(0.22, 1, 0.36, 1) both;
        }
    }

    @keyframes reveal {
        from {
            opacity: 0;
            transform: translateY(8px);
        }

        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    @media (prefers-reduced-motion: reduce) {
        .intro {
            animation: none;
        }

        .portrait,
        .portrait::after,
        .social-links a {
            transition: none;
        }
    }
</style>