<script>
    import BentoGrid from "$lib/components/BentoGrid.svelte";
    import Services from "$lib/components/Services.svelte";
    // import Integrations from "$lib/components/Integrations.svelte";
    import Projects from "$lib/components/Projects.svelte";
    import BlogPreview from "$lib/components/BlogPreview.svelte";
    import Testimonials from "$lib/components/Testimonials.svelte";
    import HeroApollo from "$lib/components/HeroApollo.svelte";
    import Separator from "$lib/components/Separator.svelte";

    let { data } = $props();
</script>

<svelte:head>
    <title>Moueen Togarvi | Full Stack Developer</title>
    <meta
        name="description"
        content="Portfolio of Moueen Togarvi - Full Stack Web Developer specializing in SvelteKit and Django."
    />
</svelte:head>

<HeroApollo
    profile={data.profile}
    skills={data.skills}
    heroPhrases={data.heroPhrases}
/>

<Separator margin="my-12 md:my-20" />

<BentoGrid
    profile={data.profile}
    projects={data.projects}
    blogPosts={data.blogPosts}
    skills={data.skills}
    testimonials={data.testimonials}
    specialties={data.specialties}
/>

<Separator margin="my-12 md:my-20" />

<Services
    services={data.services}
    skills={data.skills}
    servicePhrases={data.servicePhrases}
/>

<Separator margin="my-12 md:my-20" />

<!-- <Integrations /> -->
<Projects projects={data.projects} />

<Separator margin="my-12 md:my-20" />

<BlogPreview posts={data.blogPosts} />

<Separator margin="my-12 md:my-20" />

<Testimonials testimonials={data.testimonials} />
