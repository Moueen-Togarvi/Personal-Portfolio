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
    <div class="mb-12 flex flex-col items-start gap-4">
        <div
            class="px-3 py-1 rounded-full border border-emerald-500/20 bg-emerald-500/10 text-[10px] font-bold uppercase tracking-wider text-emerald-500 flex items-center gap-2"
        >
            <span class="relative flex h-2 w-2">
                <span
                    class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"
                ></span>
                <span
                    class="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"
                ></span>
            </span>
            Projects
        </div>
        <h2
            class="text-4xl md:text-5xl font-black mb-4 h-[1.2em] flex items-center text-white"
        >
            <span
                class="font-serif italic font-light tracking-tight bg-gradient-to-r from-white via-gray-400 to-white bg-clip-text text-transparent inline-block"
            >
                <Typewriter words={titles} />
            </span>
        </h2>
        <p class="text-gray-200 text-lg md:text-xl max-w-xl leading-relaxed">
            A showcase of recent projects blending performance, design, and
            interactivity.
        </p>
    </div>

    <div
        class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-20"
    >
        {#each projects as project, i}
            <div
                use:reveal={{
                    x: -100,
                    rotateY: -20,
                    blur: 10,
                    delay: i * 150,
                    duration: 1200,
                    once: false,
                }}
            >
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
