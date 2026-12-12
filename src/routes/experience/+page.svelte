<script lang="ts">
	import ExperienceCard from '$lib/components/ExperienceCard/ExperienceCard.svelte';
	import CommonPage from '$lib/components/CommonPage.svelte';
	import UIcon from '$lib/components/Icon/UIcon.svelte';
	import { items, title } from '@data/experience';
	import LegalLinks from '@components/Legal/Legal.svelte';
	import Credits from '@components/Credits/Credits.svelte';
</script>

<CommonPage {title}>
	<div class="experience-list">
		<p class="introduction">
			Praktische Erfahrungen, schulisches Engagement und Wettbewerbsteilnahmen.
		</p>

		{#if items.length === 0}
			<div class="p-10 flex flex-col items-center gap-3 text-[var(--accent-text)]">
				<UIcon icon="i-carbon-development" classes="text-4xl opacity-60" />
				<p class="text-sm font-light">Derzeit sind keine Einträge vorhanden.</p>
			</div>
		{:else}
			{#each items as experience, index (experience.slug)}
				<div class="experience-entry" style:--entry-delay={`${Math.min(index, 4) * 80}ms`}>
					<ExperienceCard {experience} />
				</div>
			{/each}
		{/if}
	</div>
</CommonPage>

<LegalLinks />
<Credits />

<style>
    .experience-list {
        display: flex;
        flex-direction: column;
        gap: 20px;
        width: 100%;
        max-width: 768px;
        margin: 24px auto 0;
        box-sizing: border-box;
    }

    .introduction {
        margin: 0 0 8px;
        color: var(--accent-text);
        font-size: 14px;
        line-height: 1.75;
    }

    .experience-entry {
        min-width: 0;
    }

    @media (prefers-reduced-motion: no-preference) {
        .experience-entry {
            animation: reveal-entry 500ms cubic-bezier(0.22, 1, 0.36, 1) var(--entry-delay) backwards;
        }
    }

    @keyframes reveal-entry {
        from { opacity: 0; transform: translateY(10px); }
        to { opacity: 1; transform: translateY(0); }
    }

    @media (max-width: 600px) {
        .experience-list { margin-top: 16px; gap: 16px; }
    }
</style>