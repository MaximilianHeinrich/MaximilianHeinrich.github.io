<script lang="ts">
	import { base } from '$app/paths';

	import type { Experience } from '$lib/types';

	import CommonPage
		from '$lib/components/CommonPage.svelte';

	import ExperienceCard
		from '$lib/components/ExperienceCard/ExperienceCard.svelte';

	import LegalLinks
		from '@components/Legal/Legal.svelte';

	import Credits
		from '@components/Credits/Credits.svelte';

	import { title } from '@data/experience';

	export let data: {
		experience?: Experience;
	};
</script>

<CommonPage {title}>
	<div class="w-full max-w-4xl mx-auto flex flex-col gap-6">

		<a
			href={`${base}/experience`}
			class="text-sm text-[var(--accent-text)]
                   hover:underline"
		>
			← Zurück zur Übersicht
		</a>

		{#if data.experience}
			<ExperienceCard
				experience={data.experience}
				expanded={true}
			/>
		{:else}
			<p class="text-sm text-[var(--accent-text)]">
				Der Eintrag konnte nicht geladen werden.
			</p>
		{/if}

	</div>
</CommonPage>

<LegalLinks />
<Credits />