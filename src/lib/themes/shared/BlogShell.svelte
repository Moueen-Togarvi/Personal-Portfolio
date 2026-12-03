<script lang="ts">
	import "@fontsource-variable/geist";
	import "@fontsource/poppins/400.css";
	import "@fontsource/poppins/500.css";
	import "@fontsource/poppins/600.css";
	import type { Snippet } from "svelte";
	import { page } from "$app/state";
	import { ArrowLeft } from "lucide-svelte";
	import BrandIcon from "./BrandIcon.svelte";
	import DitherField from "./DitherField.svelte";

	let { children }: { children: Snippet } = $props();
	const profile = $derived(page.data.profile);
	const year = new Date().getFullYear();
</script>

<div class="blog">
	<DitherField color={[42, 74, 190]} fade={[16, 22, 44]} opacity={0.85} density={0.32} height={420} />

	<header class="bar">
		<a href="/" class="home"><ArrowLeft size={15} /><img src="/avatar.webp" alt="" width="26" height="26" /><span>{profile?.name}</span></a>
		<nav>
			<a href="/#projects">Projects</a>
			<a href="/blog" class:on={page.url.pathname === "/blog"}>Blog</a>
			{#if profile?.github}<a href={profile.github} target="_blank" rel="noopener" aria-label="GitHub"><BrandIcon name="github" size={15} /></a>{/if}
		</nav>
	</header>

	<main class="col">
		{@render children()}
	</main>

	<footer class="col foot">
		<span>© {year} {profile?.name}</span>
		{#if profile?.email}<a href="mailto:{profile.email}">{profile.email}</a>{/if}
	</footer>
</div>

<style>
	.blog {
		--bg: #0d0d0c;
		--fg: #f0efeb;
		--muted: #8e8d89;
		--card: #161615;
		--chip: #1b1b19;
		--line: rgba(240, 239, 235, 0.08);
		position: relative;
		overflow-x: clip;
		min-height: 100vh;
		background: var(--bg);
		color: var(--fg);
		font-family: "Poppins", ui-sans-serif, system-ui, sans-serif;
		font-size: 15px;
		line-height: 1.7;
	}
	.blog :global(a) {
		color: inherit;
		text-decoration: none;
	}
	.blog :global(:is(h1, h2, h3)) {
		font-family: "Geist Variable", ui-sans-serif, system-ui, sans-serif;
		font-weight: 600;
		letter-spacing: -0.03em;
	}
	.bar {
		position: relative;
		z-index: 2;
		max-width: 760px;
		margin: 0 auto;
		padding: 22px 16px;
		display: flex;
		justify-content: space-between;
		align-items: center;
		font-size: 14px;
	}
	.home {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		font-weight: 500;
	}
	.home img {
		width: 26px;
		height: 26px;
		border-radius: 50%;
		object-fit: cover;
	}
	.home :global(svg) {
		color: var(--muted);
		transition: transform 0.2s;
	}
	.home:hover :global(svg) {
		transform: translateX(-3px);
		color: var(--fg);
	}
	nav {
		display: flex;
		align-items: center;
		gap: 4px;
	}
	nav a {
		display: inline-flex;
		padding: 4px 12px;
		border-radius: 999px;
		color: var(--muted);
	}
	nav a:hover,
	nav a.on {
		color: var(--fg);
		background: color-mix(in srgb, var(--fg) 8%, transparent);
	}
	.col {
		position: relative;
		max-width: 760px;
		margin: 0 auto;
		padding: 0 16px;
	}
	main.col {
		padding-top: 250px;
		padding-bottom: 80px;
	}
	.foot {
		display: flex;
		justify-content: space-between;
		gap: 16px;
		flex-wrap: wrap;
		padding-top: 28px;
		padding-bottom: 90px;
		border-top: 1px solid var(--line);
		font-size: 13px;
		color: var(--muted);
	}
	.foot a:hover {
		color: var(--fg);
	}
	@media (max-width: 600px) {
		main.col {
			padding-top: 190px;
		}
		.home span {
			display: none;
		}
	}
</style>
