<script>
    import BentoGrid from "$lib/components/BentoGrid.svelte";

    import HeroApollo from "$lib/components/HeroApollo.svelte";
    import Separator from "$lib/components/Separator.svelte";
    import { onMount } from "svelte";

    let { data } = $props();

    // Lazy Load Components
    let Services = $state(null);
    let Projects = $state(null);
    let BlogPreview = $state(null);
    let Testimonials = $state(null);

    onMount(async () => {
        const modules = await Promise.all([
            import("$lib/components/Services.svelte"),
            import("$lib/components/Projects.svelte"),
            import("$lib/components/BlogPreview.svelte"),
            import("$lib/components/Testimonials.svelte"),
        ]);
        Services = modules[0].default;
        Projects = modules[1].default;
        BlogPreview = modules[2].default;
        Testimonials = modules[3].default;
    });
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

{#if Services}
    <Services
        services={data.services}
        skills={data.skills}
        servicePhrases={data.servicePhrases}
    />
{:else}
    <div class="h-96 flex items-center justify-center text-gray-800">
        Loading Services...
    </div>
{/if}

<Separator margin="my-12 md:my-20" />

<!-- <Integrations /> -->
{#if Projects}
    <Projects projects={data.projects} />
{/if}

<Separator margin="my-12 md:my-20" />

{#if BlogPreview}
    <BlogPreview posts={data.blogPosts} />
{/if}

<Separator margin="my-12 md:my-20" />

{#if Testimonials}
    <Testimonials testimonials={data.testimonials} />
{/if}
