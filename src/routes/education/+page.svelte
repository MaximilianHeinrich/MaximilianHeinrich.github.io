<script lang="ts">
	import EducationCard from '$lib/components/EducationCard/EducationCard.svelte';
	import CommonPage from '$lib/components/CommonPage.svelte';
	import UIcon from '$lib/components/Icon/UIcon.svelte';
	import { items, title } from '@data/education';
	import LegalLinks from '@components/Legal/Legal.svelte';
	import Credits from '@components/Credits/Credits.svelte';
</script>

<CommonPage {title}>
	<div class="education-list">
		<p class="introduction">Mein schulischer Bildungsweg und fachbezogene Weiterbildungen.</p>
		{#if items.length === 0}
			<div class="p-10 flex flex-col items-center gap-3 text-[var(--accent-text)]">
				<UIcon icon="i-carbon-education" classes="text-4xl opacity-60" />
				<p class="text-sm font-light">Derzeit sind keine Einträge vorhanden.</p>
			</div>
		{:else}
			{#each items as education, index (education.slug)}
				<div class="education-entry" style:--entry-delay={`${Math.min(index, 4) * 80}ms`}>
					<EducationCard {education} />
				</div>
			{/each}
		{/if}
	</div>
</CommonPage>

<LegalLinks />
<Credits />

<style>
	.education-list {
		display: flex;
		flex-direction: column;
		gap: 20px;
		width: 100%;
		max-width: 768px;
		margin: 24px auto 0;
		box-sizing: border-box;
	}
	.introduction { margin: 0 0 8px; color: var(--accent-text); font-size: 14px; line-height: 1.75; }
	.education-entry { min-width: 0; }
	@media (prefers-reduced-motion: no-preference) {
		.education-entry { animation: reveal-entry 500ms cubic-bezier(0.22, 1, 0.36, 1) var(--entry-delay) backwards; }
	}
	@keyframes reveal-entry {
		from { opacity: 0; transform: translateY(10px); }
		to { opacity: 1; transform: translateY(0); }
	}
	@media (max-width: 600px) { .education-list { margin-top: 16px; gap: 16px; } }
</style>
