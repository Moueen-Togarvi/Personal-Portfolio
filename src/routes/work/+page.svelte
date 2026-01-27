<script lang="ts">
    import ProjectCard from "$lib/components/ProjectCard.svelte";
    // import LaserFlow from "$lib/components/LaserFlow.svelte";
    import Typewriter from "$lib/components/Typewriter.svelte";
    import { reveal } from "$lib/actions/reveal";
    import type { PageData } from "./$types";

    export let data: PageData;
    $: projects = data.projects;

    const titles = [
        "Selected Work",
        "Featured Projects",
        "Digital Experiences",
    ];
</script>

<svelte:head>
    <title>Work - Moueen Togarvi</title>
    <meta
        name="description"
        content="Portfolio of projects by Moueen Togarvi - Full Stack Developer"
    />
</svelte:head>

<div class="min-h-screen pt-32 pb-24 px-4 relative overflow-hidden">
    <div class="max-w-7xl mx-auto relative z-10">
        <!-- Header -->
        <div class="mb-16 text-center">
            <div
                class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 text-sm mb-6 text-emerald-500 uppercase tracking-wider relative overflow-hidden group"
            >
                <!-- Shimmer Effect -->
                <div
                    class="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-shimmer pointer-events-none"
                ></div>

                <!-- Pulsing Indicator -->
                <span class="relative flex h-2 w-2">
                    <span
                        class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"
                    ></span>
                    <span
                        class="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"
                    ></span>
                </span>

                Portfolio
            </div>
            <h1
                class="text-5xl md:text-7xl font-black mb-6 tracking-tighter leading-[0.9] text-white"
            >
                <span
                    class="font-serif italic font-light tracking-tight bg-gradient-to-r from-white via-gray-400 to-white bg-clip-text text-transparent pb-4 inline-block"
                >
                    <Typewriter words={titles} />
                </span>
            </h1>
            <p
                class="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto leading-relaxed"
            >
                A curated collection of projects that showcase my expertise in
                full-stack development, UI/UX design, and performance
                optimization.
            </p>
        </div>

        <!-- Projects Grid: Uniform 3-Column Layout -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {#each projects as project, i}
                <div use:reveal={{ delay: i * 120 }}>
                    <ProjectCard
                        {...project}
                        demoUrl={project.link}
                        repoUrl={project.github}
                    />
                </div>
            {/each}
        </div>

        <!-- CTA Section -->
        <div class="mt-24 text-center">
            <div
                class="inline-block p-12 rounded-3xl bg-gradient-to-br from-brand-accent/10 to-purple-500/10 border border-white/10"
            >
                <h2 class="text-3xl font-bold mb-4">Have a project in mind?</h2>
                <p class="text-gray-400 mb-8 max-w-md mx-auto">
                    Let's collaborate and build something amazing together.
                </p>
                <button
                    on:click={() => {
                        const user = "contact";
                        const domain = "moueen.dev";
                        window.location.href = `mailto:${user}@${domain}`;
                    }}
                    class="inline-block px-8 py-4 bg-white text-black font-bold rounded-full hover:scale-105 transition-transform cursor-pointer"
                >
                    Get in Touch
                </button>
            </div>
        </div>
    </div>
</div>

<style>
    :global(.animate-shimmer) {
        animation: shimmer 2.5s infinite;
    }

    @keyframes shimmer {
        100% {
            transform: translateX(100%);
        }
    }
</style>
