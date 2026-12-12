<script>
	import MainTitle from './MainTitle/MainTitle.svelte';
	import TabTitle from './TabTitle.svelte';

	import { t } from 'svelte-i18n';

	export let title = '{$(title)}';
</script>

<TabTitle title={$t(title)} />
<div class="flex-1 col gap-5 px-2 sm:px-4 md:px-6 py-4 sm:py-8 md:py-12">
	<MainTitle>{$t(title)}</MainTitle>
	<div class="col gap-5 flex-1">
		<slot />
	</div>
</div>
