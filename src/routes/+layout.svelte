<script lang="ts">
    import type { PageData } from './$types';
	import "../app.css";
	interface Props {
		data: PageData;
		children?: import('svelte').Snippet;
	}
	
	let { data, children }: Props = $props();
</script>

<div class="app">
	<main>
		{@render children?.()}
	</main>
	<div id="confirmation"></div>
	<div id="resultModal"></div>
</div>