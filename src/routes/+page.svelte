<script>
    import BentoGrid from "$lib/components/BentoGrid.svelte";
    import Services from "$lib/components/Services.svelte";
    import Integrations from "$lib/components/Integrations.svelte";
    import Projects from "$lib/components/Projects.svelte";
    import Testimonials from "$lib/components/Testimonials.svelte";
    import ContactForm from "$lib/components/ContactForm.svelte";
    import HeroApollo from "$lib/components/HeroApollo.svelte";
</script>

<svelte:head>
    <title>Moueen Togarvi | Full Stack Developer</title>
    <meta
        name="description"
        content="Portfolio of Moueen Togarvi - Full Stack Web Developer specializing in SvelteKit and Django."
    />
</svelte:head>

<HeroApollo />

<BentoGrid />
<Services />
<Integrations />
<Projects />
<Testimonials />
<ContactForm />
