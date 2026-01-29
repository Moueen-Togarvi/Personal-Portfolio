<script lang="ts">
    import ProjectCard from "$lib/components/ProjectCard.svelte";
    import Typewriter from "$lib/components/Typewriter.svelte";
    import { reveal } from "$lib/actions/reveal";
    import { Search, Tag, X } from "lucide-svelte";
    let { data } = $props();
    const projects = $derived(data.projects);

    let searchQuery = $state("");
    let selectedTag = $state("all");

    // Extract unique tags from all projects
    const allTags = $derived([
        "all",
        ...new Set(projects.flatMap((p) => p.tags || [])),
    ]);

    const filteredProjects = $derived(
        projects.filter((project) => {
            const matchesSearch =
                project.title
                    .toLowerCase()
                    .includes(searchQuery.toLowerCase()) ||
                project.description
                    .toLowerCase()
                    .includes(searchQuery.toLowerCase()) ||
                project.tags?.some((t) =>
                    t.toLowerCase().includes(searchQuery.toLowerCase()),
                );

            const matchesTag =
                selectedTag === "all" || project.tags?.includes(selectedTag);

            return matchesSearch && matchesTag;
        }),
    );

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

<div class="min-h-screen pt-32 pb-24 px-4 relative overflow-hidden text-white">
    <div class="max-w-7xl mx-auto relative z-10">
        <!-- Header -->
        <div class="mb-12 text-center">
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
                class="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto leading-relaxed mb-12"
            >
                A curated collection of projects that showcase my expertise in
                full-stack development, UI/UX design, and performance
                optimization.
            </p>

            <!-- Search & Filter Controls -->
            <div
                class="flex flex-col gap-8 max-w-3xl mx-auto"
                use:reveal={{ delay: 100 }}
            >
                <!-- Search Bar -->
                <div class="relative group/search">
                    <div
                        class="absolute inset-y-0 left-6 flex items-center pointer-events-none transition-colors group-focus-within/search:text-emerald-500"
                    >
                        <Search size={18} class="text-gray-500" />
                    </div>
                    <input
                        type="text"
                        bind:value={searchQuery}
                        placeholder="Search projects by title, tech stack, or description..."
                        class="w-full bg-brand-charcoal border border-white/10 rounded-full py-4 pl-14 pr-14 text-white placeholder:text-gray-600 focus:outline-none focus:border-brand-accent/40 transition-all shadow-2xl"
                    />
                    {#if searchQuery}
                        <button
                            onclick={() => (searchQuery = "")}
                            class="absolute inset-y-0 right-6 flex items-center text-gray-500 hover:text-white transition-colors"
                        >
                            <X size={18} />
                        </button>
                    {/if}
                </div>

                <!-- Tag Cloud -->
                <div class="flex flex-wrap items-center justify-center gap-2">
                    {#each allTags as tag}
                        <button
                            onclick={() => (selectedTag = tag)}
                            class="px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all duration-300 border
                                {selectedTag === tag
                                ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.2)]'
                                : 'bg-white/[0.03] border-white/5 text-gray-500 hover:bg-white/[0.05] hover:border-white/10 hover:text-gray-300'}"
                        >
                            {tag}
                        </button>
                    {/each}
                </div>
            </div>
        </div>

        <!-- Projects Grid: Uniform 3-Column Layout -->
        <div
            class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 min-h-[400px]"
        >
            {#each filteredProjects as project, i (project.id)}
                <div use:reveal={{ delay: i * 120 }}>
                    <ProjectCard
                        {...project}
                        demoUrl={project.link}
                        repoUrl={project.github}
                    />
                </div>
            {/each}

            {#if filteredProjects.length === 0}
                <div class="col-span-full py-20 text-center" use:reveal>
                    <p class="text-gray-500 text-lg">
                        No projects found matching "{searchQuery}" or tag "{selectedTag}".
                    </p>
                </div>
            {/if}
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
                    onclick={() => {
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
