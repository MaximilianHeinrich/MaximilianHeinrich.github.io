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
					<span>{name}</span>
					<span>{lastName}</span>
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
					src={`${base}/imgs/Untitled.jpg`}
					alt={`Porträt von ${name} ${lastName}`}
					width="400"
					height="485"
					fetchpriority="high"
				/>
			</div>
		</section>
	</div>
	<LegalLinks />
	<Credits />
{/if}

<style>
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
		grid-template-columns: minmax(0, 1fr) clamp(180px, 22vw, 220px);
		align-items: center;
		gap: clamp(32px, 6vw, 80px);
		width: 100%;
		max-width: 1000px;
	}

	.intro-copy { min-width: 0; }

	.home-title {
		margin: 0;
		font-family: var(--title-f);
		font-size: clamp(2.4rem, 5vw, 4rem);
		font-weight: 900;
		letter-spacing: 0.015em;
		line-height: 1.08;
		color: var(--main-text);
		overflow-wrap: break-word;
	}

	.home-title span { display: block; }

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

	.social-links a:hover { color: var(--main-text); }
	.social-links a:focus-visible { outline: 2px solid currentColor; outline-offset: 4px; }

	.portrait { width: 100%; }
	.portrait img {
		display: block;
		width: 100%;
		height: auto;
		border-radius: 6px;
		filter: grayscale(0);
	}

	.loading { margin: auto; color: var(--accent-text); }

	@media (max-width: 767px) {
		.home { padding: 32px 22px 64px; }
		.intro { grid-template-columns: minmax(0, 1fr); gap: 28px; max-width: 540px; text-align: center; }
		.portrait { grid-row: 1; width: 148px; margin: 0 auto; }
		.home-title { font-size: clamp(2rem, 7vw, 3rem); }
		.subtitle { margin: 14px 0 20px; font-size: 10px; }
		.description { font-size: 15px; line-height: 1.8; }
		.social-links { justify-content: center; }
	}

	@media (prefers-reduced-motion: no-preference) {
		.intro { animation: reveal 500ms cubic-bezier(0.22, 1, 0.36, 1) both; }
	}
	@keyframes reveal {
		from { opacity: 0; transform: translateY(8px); }
		to { opacity: 1; transform: translateY(0); }
	}
	@media (prefers-reduced-motion: reduce) {
		.social-links a { transition: none; }
	}
</style>
