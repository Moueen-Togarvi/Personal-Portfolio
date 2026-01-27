<script>
    import ProjectCard from "./ProjectCard.svelte";
    import Typewriter from "./Typewriter.svelte";
    import { reveal } from "$lib/actions/reveal";
    import { ArrowRight } from "lucide-svelte";

    const titles = [
        "Selected Work",
        "Featured Projects",
        "Digital Experiences",
    ];

    let { projects = [] } = $props();
</script>

<section id="work" class="py-24 px-4 max-w-7xl mx-auto">
    <div class="mb-12">
        <h2 class="text-4xl font-bold mb-4 h-[1.2em] flex items-center">
            <Typewriter words={titles} />
        </h2>
        <p class="text-gray-400 max-w-xl">
            A showcase of recent projects blending performance, design, and
            interactivity.
        </p>
    </div>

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

    <div class="mt-16 text-center" use:reveal={{ delay: 500 }}>
        <a
            href="/work"
            class="inline-flex items-center gap-3 px-8 py-4 bg-white/5 text-white font-bold rounded-full border border-white/10 hover:bg-white/10 transition-all duration-300"
        >
            View All Work
            <ArrowRight size={18} class="text-brand-accent" />
        </a>
    </div>
</section>
