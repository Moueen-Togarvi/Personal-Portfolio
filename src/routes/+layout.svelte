<script>
	import "../app.css";
	import Navbar from "$lib/components/Navbar.svelte";
	import Footer from "$lib/components/Footer.svelte";
	import { protect } from "$lib/actions/protect";
	let { data, children } = $props();
</script>

<div
	class="min-h-screen flex flex-col bg-brand-black text-white selection:bg-brand-accent selection:text-white relative"
>
	<!-- Global Noise Texture (Inline SVG for performance) -->
	<div
		class="fixed inset-0 opacity-20 pointer-events-none z-50"
		style="background-image: url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22300%22 height=%22300%22%3E%3Cfilter id=%22noise%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noise)%22 opacity=%220.5%22/%3E%3C/svg%3E');"
	></div>

	<div class="relative z-10 flex flex-col min-h-screen">
		<Navbar profile={data.profile} />
		<main class="flex-grow">
			{@render children()}
		</main>
		<Footer profile={data.profile} />
	</div>
</div>
