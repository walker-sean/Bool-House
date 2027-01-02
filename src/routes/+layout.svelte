<script lang="ts">
	import DemoLinks from './demo/DemoLinks.svelte';
	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';
	import { resolve } from '$app/paths';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>
<div class="navbar bg-base-100 shadow-sm">
	<div class="navbar-start"></div>
	<div class="navbar-center">
		<a class="btn btn-ghost text-xl" href={resolve('/')}>Bool House</a>
	</div>
	<div class="navbar-end"></div>
</div>
{@render children()}
<DemoLinks />
