<script lang="ts">
	import type { Education } from '$lib/types';
	import Assets, { isDark, resolveAsset } from '$lib/data/assets';

	export let education: Education;

	const formatDate = (date: Date, precision: 'day' | 'month' | 'year'): string => {
		const options: Intl.DateTimeFormatOptions = precision === 'day'
			? { day: '2-digit', month: '2-digit', year: 'numeric' }
			: precision === 'year'
				? { year: 'numeric' }
				: { month: 'long', year: 'numeric' };
		return date.toLocaleDateString('de-DE', options);
	};

	const dateMetadata = (period: Education['period']): { label: string; value: string } => {
		const precision = period.precision ?? 'month';
		const from = period.from ? formatDate(period.from, precision) : '';
		const to = period.to ? formatDate(period.to, precision) : '';
		const expected = period.expected ? formatDate(period.expected, precision) : '';

		if (to) {
			if (from && from !== to) return { label: 'Zeitraum', value: `${from} – ${to}` };
			return { label: 'Abschluss', value: to };
		}
		if (expected) {
			if (from) return { label: 'Zeitraum', value: `${from} – vsl. ${expected}` };
			return { label: 'Voraussichtlicher Abschluss', value: expected };
		}
		return { label: 'Beginn', value: from };
	};

	$: metadata = [
		dateMetadata(education.period),
		{ label: 'Standort', value: education.location },
		...(education.status ? [{
			label: 'Status',
			value: education.status === 'completed' ? 'Abgeschlossen' : 'In Bearbeitung'
		}] : []),
		...(education.metadata ?? [])
	].filter(item => item.value.trim().length > 0);

	$: primary = education.primaryLink?.to.trim() ? education.primaryLink : undefined;
	$: links = (education.links ?? []).filter(link => link.to.trim().length > 0 && link.to !== primary?.to);
	$: subjects = education.subjects.map(subject => subject.trim()).filter(Boolean);
	$: description = education.shortDescription.trim() || education.description.trim();
	// Only invert known monochrome placeholders. Real logos retain their grayscale treatment.
	$: invertLogo = $isDark && (education.logo === Assets.Calculator || education.logo === Assets.FileText);
</script>

<article class="education-card" class:clickable={!!primary}>
	<header class="card-header">
		<div class="logo-container">
			<img src={resolveAsset(education.logo, $isDark)} alt=""
				class="institution-logo" class:monochrome-dark={invertLogo} />
		</div>
		<div class="heading">
			<span class="institution">{education.organization}</span>
			<h2 class="education-title">
				{#if primary}
					<a class="stretched-link" href={primary.to}
						target={primary.newTab ? '_blank' : undefined}
						rel={primary.newTab ? 'noopener noreferrer' : undefined}
						aria-label={`${education.degree}: ${primary.label}${primary.newTab ? ' (neuer Tab)' : ''}`}>
						{education.degree}
					</a>
				{:else}
					{education.degree}
				{/if}
			</h2>
			<span class="education-type">{education.classification}</span>
		</div>
	</header>

	{#if metadata.length}
		<dl class="metadata">
			{#each metadata as item}
				<div class="metadata-item">
					<dt>{item.label}</dt>
					<dd>
						{#if item.label === 'Status' && education.status}
							<span class="status">
								{#if education.status === 'completed'}
									<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><circle cx="8" cy="8" r="6.4"/><path d="m4.7 8.1 2.2 2.2 4.5-4.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
								{:else}
									<span class="status-dot" aria-hidden="true"></span>
								{/if}
								{item.value}
							</span>
						{:else}
							{item.value}
						{/if}
					</dd>
				</div>
			{/each}
		</dl>
	{/if}

	{#if description}
		<p class="description">{description}</p>
	{/if}

	{#if subjects.length}
		<div class="topics" aria-label="Fachliche Schwerpunkte">
			{#each subjects as subject}
				<span class="topic">{subject}</span>
			{/each}
		</div>
	{/if}

	{#if primary || links.length}
		<footer class="card-footer">
			{#if primary}
				<span class="detail-label" aria-hidden="true">
					{primary.label}<span class="detail-arrow">{primary.newTab ? '↗' : '→'}</span>
				</span>
			{/if}
			{#if links.length}
				<div class="external-links">
					{#each links as link}
						<a class="external-link" href={link.to}
							target={link.newTab ? '_blank' : undefined}
							rel={link.newTab ? 'noopener noreferrer' : undefined}
							aria-label={`${link.label}${link.newTab ? ' (neuer Tab)' : ''}`}>
							{link.label}
							<span class="detail-arrow" aria-hidden="true">{link.newTab ? '↗' : '→'}</span>
						</a>
					{/each}
				</div>
			{/if}
		</footer>
	{/if}
</article>

<style>
	.education-card {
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
		transition: transform var(--transition-duration) var(--ease-smooth),
			background-color var(--transition-duration) var(--ease-smooth),
			border-color var(--transition-duration) var(--ease-smooth),
			box-shadow var(--transition-duration) var(--ease-smooth);
	}
	.clickable { cursor: pointer; }
	.card-header { display: flex; align-items: flex-start; gap: 16px; }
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
		transition: background-color var(--transition-duration) var(--ease-smooth),
			border-color var(--transition-duration) var(--ease-smooth);
	}
	.institution-logo {
		width: 30px;
		height: 30px;
		object-fit: contain;
		filter: grayscale(1);
		opacity: .8;
		transition: opacity var(--transition-duration) var(--ease-smooth);
	}
	.institution-logo.monochrome-dark { filter: grayscale(1) invert(1); }
	.heading { display: flex; flex-direction: column; justify-content: center; gap: 4px; flex: 1; min-width: 0; }
	.institution {
		font-size: 11px;
		font-weight: 400;
		letter-spacing: .12em;
		line-height: 1.5;
		text-transform: uppercase;
		color: var(--accent-text);
		overflow-wrap: anywhere;
	}
	.education-title {
		margin: 0;
		font-size: 21px;
		font-weight: 500;
		line-height: 1.4;
		letter-spacing: -.02em;
		color: var(--text);
		overflow-wrap: anywhere;
	}
	.education-type { font-size: 12px; line-height: 1.5; color: var(--accent-text); }
	.metadata {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(150px, 100%), 1fr));
		gap: 14px 22px;
		margin: 0;
		padding-top: 15px;
		border-top: 1px solid var(--border);
	}
	.metadata-item { display: flex; flex-direction: column; gap: 5px; min-width: 0; }
	.metadata-item dt { font-size: 10px; letter-spacing: .08em; line-height: 1.5; text-transform: uppercase; color: var(--accent-text); }
	.metadata-item dd { margin: 0; font-size: 13px; line-height: 1.5; overflow-wrap: anywhere; color: var(--text); }
	.status { display: inline-flex; align-items: center; gap: 6px; }
	.status svg { flex-shrink: 0; color: var(--accent-text); }
	.status-dot { width: 6px; height: 6px; border-radius: 50%; background-color: var(--accent-text); flex-shrink: 0; }
	.description { margin: 0; font-size: 14px; line-height: 1.85; font-weight: 400; color: var(--text); opacity: .85; overflow-wrap: anywhere; }
	.topics { display: flex; flex-wrap: wrap; gap: 8px; }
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
	.stretched-link { color: inherit; text-decoration: none; }
	.stretched-link::after { content: ''; position: absolute; inset: 0; z-index: 1; border-radius: var(--card-radius); }
	.stretched-link:focus-visible::after { outline: 2px solid var(--text); outline-offset: 4px; }
	.card-footer { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px; padding-top: 15px; border-top: 1px solid var(--border); }
	.detail-label, .external-link { display: inline-flex; align-items: center; gap: 8px; font-size: 12px; color: var(--accent-text); transition: color 250ms var(--ease-smooth); }
	.external-links { display: flex; flex-wrap: wrap; gap: 12px 18px; }
	.detail-label + .external-links { margin-left: auto; }
	.external-link { position: relative; z-index: 2; text-decoration: none; line-height: 1.5; overflow-wrap: anywhere; }
	.detail-arrow { display: inline-block; flex-shrink: 0; transition: transform var(--transition-duration) var(--ease-smooth); }
	.external-link:hover, .external-link:focus-visible { color: var(--text); text-decoration: underline; }
	.external-link:focus-visible { outline: 2px solid var(--text); outline-offset: 4px; border-radius: 3px; }
	.education-card:focus-within { border-color: var(--accent-text); }
	.clickable:focus-within .detail-label { color: var(--text); }
	@media (hover: hover) and (pointer: fine) {
		.clickable:hover {
			transform: translateY(-2px);
			background-color: color-mix(in srgb, var(--main) 95%, var(--text) 5%);
			border-color: color-mix(in srgb, var(--border) 70%, var(--text) 30%);
			box-shadow: 0 10px 28px rgba(0, 0, 0, .08);
		}
		.clickable:hover .logo-container { background-color: color-mix(in srgb, var(--main) 90%, var(--text) 10%); }
		.clickable:hover .institution-logo { opacity: 1; }
		.clickable:hover .detail-label { color: var(--text); }
		.clickable:hover .detail-label .detail-arrow, .external-link:hover .detail-arrow { transform: translateX(3px); }
	}
	@media (max-width: 600px) {
		.education-card { padding: 18px; gap: 16px; }
		.card-header { gap: 12px; }
		.logo-container { width: 42px; height: 42px; }
		.institution-logo { width: 26px; height: 26px; }
		.education-title { font-size: 18px; }
		.metadata { gap: 12px 16px; }
		.detail-label + .external-links { margin-left: 0; }
	}
	@media (prefers-reduced-motion: reduce) {
		.education-card, .logo-container, .institution-logo, .detail-label, .detail-arrow, .external-link { transition: none; }
		.clickable:hover, .clickable:hover .detail-label .detail-arrow, .external-link:hover .detail-arrow { transform: none; }
	}
</style>
