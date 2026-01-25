<script>
	import '../app.css';
	import Navbar from '$lib/components/Navbar.svelte';
	import Footer from '$lib/components/Footer.svelte';
	let { children } = $props();
</script>

<div class="min-h-screen flex flex-col bg-brand-black text-white selection:bg-brand-accent selection:text-white">
	<Navbar />
	<main class="flex-grow pt-20">
		{@render children()}
	</main>
	<Footer />
</div>
