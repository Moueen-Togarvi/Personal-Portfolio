<script>
	import "../app.css";
	import Navbar from "$lib/components/Navbar.svelte";
	import Footer from "$lib/components/Footer.svelte";
	let { children } = $props();
</script>

<div
	class="min-h-screen flex flex-col bg-brand-black text-white selection:bg-brand-accent selection:text-white relative"
>
	<!-- Global Noise Texture -->
	<div
		class="fixed inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none z-0"
	></div>

	<div class="relative z-10 flex flex-col min-h-screen">
		<Navbar />
		<main class="flex-grow pt-20">
			{@render children()}
		</main>
		<Footer />
	</div>
</div>
