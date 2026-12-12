<script lang="ts">
	import type { Experience, ContractType } from '$lib/types';
	import Markdown from '../Markdown.svelte';
	import Assets, { resolveAsset, isDark } from '$lib/data/assets';
	import { base } from '$app/paths';

	export let experience: Experience;
	export let expanded = false;

	const contractLabels: Record<ContractType, string> = {
		'Full-time': 'Vollzeit',
		'Part-time': 'Teilzeit',
		'Self-employed': 'Selbstständig',
		'Freelance': 'Freiberuflich',
		'Contract': 'Vertragstätigkeit',
		'Internship': 'Praktikum'
	};

	const formatDate = (
		date: Date,
		precision: 'day' | 'month' | 'year'
	): string => {
		const options: Intl.DateTimeFormatOptions =
			precision === 'day'
				? { day: '2-digit', month: '2-digit', year: 'numeric' }
				: precision === 'year'
					? { year: 'numeric' }
					: { month: 'long', year: 'numeric' };

		return date.toLocaleDateString('de-DE', options);
	};

	const formatPeriod = (period: Experience['period']): string => {
		if (!period) return '';

		const precision = period.precision ?? 'month';
		const from = formatDate(period.from, precision);

		if (period.ongoing) return `${from} – heute`;
		if (!period.to) return from;

		const to = formatDate(period.to, precision);
		return from === to ? from : `${from} – ${to}`;
	};

	$: detailUrl = `${base}/experience/${experience.slug}`;

	// Invert only the known monochrome placeholder icons, not real logos.
	$: invertLogo = $isDark && (
		experience.logo === Assets.Building || experience.logo === Assets.Users
	);

	$: metadata = [
		{ label: 'Zeitraum', value: formatPeriod(experience.period) },
		{ label: 'Standort', value: experience.location ?? '' },
		...(experience.contract ? [{
			label: 'Vertragsart', value: contractLabels[experience.contract]
		}] : []),
		...(experience.metadata ?? [])
	].filter(item => item.value.trim().length > 0);

	$: links = experience.links.filter(link => link.to.trim().length > 0);
</script>

<article class="experience-card" class:clickable={!expanded}>
	<header class="card-header">
		<div class="logo-container">
			<img
				src={resolveAsset(experience.logo, $isDark)}
				alt=""
				class="institution-logo"
				class:monochrome-dark={invertLogo}
			/>
		</div>

		<div class="heading">
			<span class="institution">{experience.company}</span>

			<h2 class="experience-title">
				{#if !expanded}
					<a href={detailUrl} class="stretched-link">
						{experience.name}
					</a>
				{:else}
					{experience.name}
				{/if}
			</h2>

			{#if experience.type}
				<span class="experience-type">{experience.type}</span>
			{/if}
		</div>
	</header>

	{#if metadata.length > 0}
		<dl class="metadata">
			{#each metadata as item}
				<div class="metadata-item">
					<dt>{item.label}</dt>
					<dd>{item.value}</dd>
				</div>
			{/each}
		</dl>
	{/if}

	{#if expanded && experience.description}
		<div class="description markdown">
			<Markdown content={experience.description} />
		</div>
	{:else if experience.shortDescription}
		<p class="description">{experience.shortDescription}</p>
	{/if}

	{#if experience.highlights?.length}
		<section class="highlights">
			<h3 class="section-label">Einblicke und Tätigkeiten</h3>
			<ul>
				{#each experience.highlights as highlight}
					<li>{highlight}</li>
				{/each}
			</ul>
		</section>
	{/if}

	{#if experience.topics?.length}
		<div class="topics">
			{#each experience.topics as topic}
				<span class="topic">{topic}</span>
			{/each}
		</div>
	{/if}

	{#if experience.skills.length > 0}
		<div class="skills">
			{#each experience.skills as skill}
				<a class="skill-link" href={`${base}/skills/${skill.slug}`}>
					<img src={resolveAsset(skill.logo, $isDark)} alt="" />
					{skill.name}
				</a>
			{/each}
		</div>
	{/if}

	{#if !expanded || links.length > 0}
		<footer class="card-footer">
			{#if !expanded}
                <span class="detail-label" aria-hidden="true">
                    Weitere Informationen
                    <svg
											class="detail-arrow"
	                    width="16" height="16" viewBox="0 0 24 24"
	                    fill="none" stroke="currentColor" stroke-width="1.5"
	                    stroke-linecap="round" stroke-linejoin="round"
	                    aria-hidden="true"
										>
                        <path d="M4 12h15" />
                        <path d="m13 6 6 6-6 6" />
                    </svg>
                </span>
			{/if}

			{#if links.length > 0}
				<div class="external-links">
					{#each links as link}
						<a
							href={link.to}
							target={link.newTab ? '_blank' : undefined}
							rel={link.newTab ? 'noopener noreferrer' : undefined}
							class="external-link"
						>
							{link.label}{#if link.newTab}<span aria-hidden="true"> ↗</span>{/if}
						</a>
					{/each}
				</div>
			{/if}
		</footer>
	{/if}
</article>

<style>
    .experience-card {
        --ease-smooth: cubic-bezier(0.22, 1, 0.36, 1);
        --transition-duration: 350ms;
        --card-radius: 14px;

        position: relative;
        isolation: isolate;
        display: flex;
        flex-direction: column;
        gap: 18px;
        width: 100%;
        box-sizing: border-box;
        padding: 26px;

        background-color: var(--main);
        background-color: color-mix(in srgb, var(--main) 98%, var(--text) 2%);
        border: 1px solid var(--border);
        border-radius: var(--card-radius);

        transition:
                transform var(--transition-duration) var(--ease-smooth),
                background-color var(--transition-duration) var(--ease-smooth),
                border-color var(--transition-duration) var(--ease-smooth),
                box-shadow var(--transition-duration) var(--ease-smooth);
    }

    .clickable { cursor: pointer; }

    .card-header {
        display: flex;
        align-items: flex-start;
        gap: 16px;
    }

    .logo-container {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 52px;
        height: 52px;
        flex-shrink: 0;
        box-sizing: border-box;
        background-color: color-mix(in srgb, var(--main) 95%, var(--text) 5%);
        border: 1px solid var(--border);
        border-radius: 10px;
        transition:
                background-color var(--transition-duration) var(--ease-smooth),
                border-color var(--transition-duration) var(--ease-smooth);
    }

    .institution-logo {
        width: 30px;
        height: 30px;
        object-fit: contain;
        filter: grayscale(1);
        opacity: 0.8;
        transition: opacity var(--transition-duration) var(--ease-smooth);
    }

    .institution-logo.monochrome-dark {
        filter: grayscale(1) invert(1);
    }

    .heading {
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 4px;
        flex: 1;
        min-width: 0;
    }

    .institution {
        font-size: 11px;
        font-weight: 400;
        letter-spacing: 0.12em;
        line-height: 1.5;
        text-transform: uppercase;
        color: var(--accent-text);
    }

    .experience-title {
        margin: 0;
        font-size: 21px;
        font-weight: 500;
        line-height: 1.4;
        letter-spacing: -0.02em;
        color: var(--text);
        overflow-wrap: anywhere;
    }

    .experience-type {
        font-size: 12px;
        line-height: 1.5;
        color: var(--accent-text);
    }

    /* The title link covers the card; other links sit above its overlay. */
    .stretched-link {
        color: inherit;
        text-decoration: none;
    }

    .stretched-link::after {
        content: '';
        position: absolute;
        inset: 0;
        z-index: 1;
        border-radius: var(--card-radius);
    }

    .stretched-link:focus-visible::after {
        outline: 2px solid var(--text);
        outline-offset: 4px;
    }

    .metadata {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(min(140px, 100%), 1fr));
        gap: 14px 22px;
        margin: 0;
        padding-top: 15px;
        border-top: 1px solid var(--border);
    }

    .metadata-item {
        display: flex;
        flex-direction: column;
        gap: 5px;
        min-width: 0;
    }

    .metadata-item dt {
        font-size: 10px;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: var(--accent-text);
    }

    .metadata-item dd {
        margin: 0;
        font-size: 13px;
        line-height: 1.5;
        overflow-wrap: anywhere;
        color: var(--text);
    }

    .description {
        margin: 0;
        font-size: 14px;
        line-height: 1.85;
        font-weight: 400;
        color: var(--text);
        opacity: 0.85;
        overflow-wrap: anywhere;
    }

    .section-label {
        margin: 0 0 10px;
        font-size: 11px;
        font-weight: 400;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: var(--accent-text);
    }

    .highlights ul {
        margin: 0;
        padding-left: 18px;
        list-style: disc;
        display: flex;
        flex-direction: column;
        gap: 6px;
    }

    .highlights li {
        font-size: 13px;
        line-height: 1.65;
    }

    .topics {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
    }

    .topic {
        padding: 5px 10px;
        background-color: color-mix(in srgb, var(--main) 96%, var(--text) 4%);
        border: 1px solid var(--border);
        border-radius: 5px;
        font-size: 11px;
        line-height: 1.5;
        color: var(--accent-text);
        overflow-wrap: anywhere;
        max-width: 100%;
        box-sizing: border-box;
    }

    .skills {
        display: flex;
        flex-wrap: wrap;
        gap: 12px;
    }

    .skill-link,
    .external-link {
        position: relative;
        z-index: 2;
        font-size: 12px;
        color: var(--accent-text);
        text-decoration: none;
        transition: color 250ms var(--ease-smooth);
    }

    .skill-link {
        display: inline-flex;
        align-items: center;
        gap: 6px;
    }

    .skill-link img {
        width: 15px;
        height: 15px;
        object-fit: contain;
    }

    .card-footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 12px;
        padding-top: 15px;
        border-top: 1px solid var(--border);
    }

    .detail-label {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        font-size: 12px;
        color: var(--accent-text);
        transition: color var(--transition-duration) var(--ease-smooth);
    }

    .detail-arrow {
        flex-shrink: 0;
        transition: transform var(--transition-duration) var(--ease-smooth);
    }

    .external-links {
        display: flex;
        flex-wrap: wrap;
        gap: 12px;
        margin-left: auto;
    }

    .external-link:hover,
    .external-link:focus-visible,
    .skill-link:hover,
    .skill-link:focus-visible {
        color: var(--text);
        text-decoration: underline;
    }

    .clickable:focus-within {
        border-color: var(--accent-text);
    }

    .clickable:focus-within .detail-label {
        color: var(--text);
    }

    @media (hover: hover) and (pointer: fine) {
        .clickable:hover {
            transform: translateY(-2px);
            background-color: color-mix(in srgb, var(--main) 95%, var(--text) 5%);
            border-color: color-mix(in srgb, var(--border) 70%, var(--text) 30%);
            box-shadow: 0 10px 28px rgba(0, 0, 0, 0.08);
        }

        .clickable:hover .logo-container {
            background-color: color-mix(in srgb, var(--main) 90%, var(--text) 10%);
            border-color: color-mix(in srgb, var(--border) 80%, var(--text) 20%);
        }

        .clickable:hover .institution-logo { opacity: 1; }
        .clickable:hover .detail-label { color: var(--text); }
        .clickable:hover .detail-arrow { transform: translateX(5px); }
    }

    @media (max-width: 600px) {
        .experience-card { padding: 18px; gap: 16px; }
        .card-header { gap: 12px; }
        .logo-container { width: 42px; height: 42px; }
        .institution-logo { width: 26px; height: 26px; }
        .experience-title { font-size: 18px; }
        .metadata { gap: 12px 16px; }
        .external-links { margin-left: 0; }
    }

    @media (prefers-reduced-motion: reduce) {
        .experience-card,
        .logo-container,
        .institution-logo,
        .detail-label,
        .detail-arrow,
        .external-link,
        .skill-link { transition: none; }

        .clickable:hover,
        .clickable:hover .detail-arrow { transform: none; }
    }
</style>