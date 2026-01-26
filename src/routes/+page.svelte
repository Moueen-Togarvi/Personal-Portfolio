<script>
    import BentoGrid from "$lib/components/BentoGrid.svelte";
    import Services from "$lib/components/Services.svelte";
    // import Integrations from "$lib/components/Integrations.svelte";
    import Projects from "$lib/components/Projects.svelte";
    import BlogPreview from "$lib/components/BlogPreview.svelte";
    import Testimonials from "$lib/components/Testimonials.svelte";
    import HeroApollo from "$lib/components/HeroApollo.svelte";

    let { data } = $props();
</script>

<svelte:head>
    <title>Moueen Togarvi | Full Stack Developer</title>
    <meta
        name="description"
        content="Portfolio of Moueen Togarvi - Full Stack Web Developer specializing in SvelteKit and Django."
    />
</svelte:head>

<HeroApollo profile={data.profile} />

<BentoGrid />
<Services services={data.services} />
<!-- <Integrations /> -->
<Projects />
<BlogPreview />
<Testimonials />
