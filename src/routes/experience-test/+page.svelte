<script lang="ts">
    import {
        Terminal,
        Cpu,
        Zap,
        ChevronRight,
        Code2,
        Globe,
        Server,
        Shield,
        Database,
        Play,
    } from "lucide-svelte";
    import { fade, fly, slide } from "svelte/transition";
    import { onMount } from "svelte";
    import Typewriter from "$lib/components/Typewriter.svelte"; // Assuming you have this, otherwise I'll mock it

    let experiences = [
        {
            level: "LVL 03",
            role: "Lead Developer",
            company: "Full Stack Lab",
            period: "2023_PRESENT",
            description:
                "Orchestrating microservices & leading squads. System throughput +400%.",
            stack: ["SvelteKit", "Node", "PostgreSQL"],
            logs: [
                "> Initializing leadership module...",
                "> Optimizing database queries...",
                "> Deploying to production...",
            ],
        },
        {
            level: "LVL 02",
            role: "Senior Engineer",
            company: "Creative Agency",
            period: "2021_2023",
            description:
                "Crafting award-winning UIs. Reduced bundle size by 60%.",
            stack: ["React", "Three.js", "WebGL"],
            logs: [
                "> Rendering 3D assets...",
                "> Compiling shaders...",
                "> optimizing frame rate...",
            ],
        },
        {
            level: "LVL 01",
            role: "Software Dev",
            company: "Tech Start-up",
            period: "2019_2021",
            description:
                "Building core APIs. Employee #4. Wrote the initial payment pipeline.",
            stack: ["Vue", "Python", "Docker"],
            logs: [
                "> Dockerizing containers...",
                "> Setting up CI/CD...",
                "> Fixing payment bugs...",
            ],
        },
    ];

    // Idea 2 State
    let activeTerminalIndex = 0;

    // Idea 3 State
    let hoveredAccordion = 0;
</script>

<div
    class="min-h-screen bg-[#050505] text-white p-6 md:p-12 pt-32 font-sans selection:bg-emerald-500/30"
>
    <div class="max-w-7xl mx-auto space-y-40">
        <header class="text-center space-y-6">
            <h1
                class="text-5xl md:text-8xl font-black tracking-tighter uppercase glitch-text"
                data-text="EXPERIENCE_V2"
            >
                EXPERIENCE_<span class="text-emerald-500">V2</span>
            </h1>
            <p
                class="text-gray-400 font-mono text-sm border border-white/10 inline-block px-4 py-2 rounded-full"
            >
                SYSTEM_STATUS: <span class="text-emerald-500 animate-pulse"
                    >OPTIMIZED</span
                >
            </p>
        </header>

        <!-- CONCEPT A: THE "LEVEL SELECT" (Horizontal Parallax) -->
        <section>
            <div
                class="flex items-end justify-between mb-12 border-b border-white/10 pb-4"
            >
                <div>
                    <span class="text-emerald-500 font-mono text-xs mb-2 block"
                        >CONCEPT_A</span
                    >
                    <h2 class="text-4xl font-black uppercase tracking-tight">
                        Level Select
                    </h2>
                </div>
                <div class="hidden md:flex gap-2">
                    <div
                        class="w-3 h-3 bg-emerald-500 rounded-full animate-bounce"
                    ></div>
                    <div class="w-3 h-3 bg-gray-700 rounded-full"></div>
                    <div class="w-3 h-3 bg-gray-700 rounded-full"></div>
                </div>
            </div>

            <div
                class="flex overflow-x-auto gap-8 pb-12 snap-x snap-mandatory hide-scrollbar"
            >
                {#each experiences as exp, i}
                    <div
                        class="relative flex-none w-[85vw] md:w-[600px] snap-center group perspective-1000"
                    >
                        <!-- Card Container -->
                        <div
                            class="relative h-[350px] bg-[#111] rounded-[40px] border border-white/10 overflow-hidden transform transition-all duration-500 group-hover:scale-[1.02] group-hover:border-emerald-500/50 group-hover:shadow-[0_0_50px_rgba(16,185,129,0.1)]"
                        >
                            <!-- Background Level Text -->
                            <div
                                class="absolute -right-8 -bottom-16 text-[180px] font-black text-white/5 leading-none select-none transition-transform duration-700 group-hover:-translate-x-10 group-hover:-translate-y-10"
                            >
                                {i + 1}
                            </div>

                            <!-- Content -->
                            <div
                                class="relative z-10 p-10 h-full flex flex-col justify-between"
                            >
                                <!-- Top Bar -->
                                <div class="flex justify-between items-start">
                                    <div
                                        class="px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-emerald-500 text-xs font-bold font-mono"
                                    >
                                        {exp.period}
                                    </div>
                                    <Globe
                                        class="text-gray-600 group-hover:text-emerald-400 transition-colors"
                                    />
                                </div>

                                <!-- Main Info -->
                                <div>
                                    <h3
                                        class="text-4xl font-black text-white mb-2 tracking-tight group-hover:text-emerald-400 transition-colors"
                                    >
                                        {exp.role}
                                    </h3>
                                    <p
                                        class="text-xl text-gray-400 font-medium mb-1"
                                    >
                                        {exp.company}
                                    </p>
                                </div>

                                <!-- Footer / Stats -->
                                <div class="space-y-4">
                                    <div
                                        class="h-[1px] w-full bg-white/10 group-hover:bg-emerald-500/30 transition-colors"
                                    ></div>
                                    <div class="flex justify-between items-end">
                                        <p
                                            class="text-gray-500 text-sm max-w-[70%]"
                                        >
                                            {exp.description}
                                        </p>
                                        <button
                                            class="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-emerald-500 group-hover:text-black transition-all"
                                        >
                                            <Play
                                                size={20}
                                                fill="currentColor"
                                            />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                {/each}
            </div>
        </section>

        <!-- CONCEPT B: THE "CYBERDECK" (Interactive Terminal) -->
        <section>
            <div
                class="flex items-end justify-between mb-12 border-b border-white/10 pb-4"
            >
                <div>
                    <span class="text-emerald-500 font-mono text-xs mb-2 block"
                        >CONCEPT_B</span
                    >
                    <h2 class="text-4xl font-black uppercase tracking-tight">
                        The Cyberdeck
                    </h2>
                </div>
            </div>

            <div
                class="grid grid-cols-1 md:grid-cols-12 gap-0 border border-white/10 rounded-xl overflow-hidden bg-[#0A0A0A] shadow-2xl"
            >
                <!-- Sidebar (File Explorer) -->
                <div
                    class="md:col-span-4 bg-[#111] border-r border-white/10 p-6 flex flex-col gap-2"
                >
                    <div class="text-xs font-mono text-gray-500 mb-4 px-2">
                        // SELECT_MODULE
                    </div>
                    {#each experiences as exp, i}
                        <button
                            class="w-full text-left px-4 py-4 rounded-lg font-mono text-sm border transition-all duration-200 group flex items-center justify-between
                            {activeTerminalIndex === i
                                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                                : 'bg-transparent border-transparent text-gray-400 hover:bg-white/5'}"
                            onclick={() => (activeTerminalIndex = i)}
                        >
                            <span class="flex items-center gap-2">
                                <Terminal size={14} />
                                {exp.company
                                    .toLowerCase()
                                    .replace(/ /g, "_")}.exe
                            </span>
                            {#if activeTerminalIndex === i}
                                <span
                                    class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"
                                ></span>
                            {/if}
                        </button>
                    {/each}
                </div>

                <!-- Main Terminal Window -->
                <div
                    class="md:col-span-8 bg-[#080808] p-8 aspect-video md:aspect-auto font-mono text-sm relative overflow-hidden flex flex-col"
                >
                    <!-- Scanline -->
                    <div
                        class="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-20 pointer-events-none bg-[length:100%_2px,3px_100%] pointer-events-none"
                    ></div>

                    {#key activeTerminalIndex}
                        <div
                            in:fade={{ duration: 200 }}
                            class="relative z-10 space-y-6"
                        >
                            <!-- Header -->
                            <div class="border-b border-white/10 pb-4 mb-4">
                                <span class="text-gray-500"
                                    >root@moueen:~/experience#</span
                                >
                                <span class="text-emerald-400"
                                    >./run_{experiences[
                                        activeTerminalIndex
                                    ].company
                                        .split(" ")[0]
                                        .toLowerCase()}</span
                                >
                            </div>

                            <!-- JSON Output -->
                            <div class="grid gap-2 text-gray-300">
                                <div>
                                    <span class="text-purple-400">const</span>
                                    <span class="text-blue-400">role</span>
                                    =
                                    <span class="text-orange-400"
                                        >"{experiences[activeTerminalIndex]
                                            .role}"</span
                                    >;
                                </div>
                                <div>
                                    <span class="text-purple-400">const</span>
                                    <span class="text-blue-400">duration</span>
                                    =
                                    <span class="text-orange-400"
                                        >"{experiences[activeTerminalIndex]
                                            .period}"</span
                                    >;
                                </div>
                                <div class="mt-2">
                                    <span class="text-gray-500"
                                        >// {experiences[activeTerminalIndex]
                                            .description}</span
                                    >
                                </div>
                            </div>

                            <!-- Live Logs -->
                            <div class="mt-8 space-y-1">
                                {#each experiences[activeTerminalIndex].logs as log, j}
                                    <div
                                        class="flex gap-2 text-emerald-500/80"
                                        style="animation: fadeInUp 0.3s forwards {j *
                                            0.2}s; opacity: 0; transform: translateY(10px);"
                                    >
                                        {log}
                                    </div>
                                {/each}
                            </div>

                            <!-- Stack Badges -->
                            <div
                                class="mt-8 pt-6 border-t border-white/10 flex gap-2"
                            >
                                {#each experiences[activeTerminalIndex].stack as tech}
                                    <span
                                        class="px-2 py-1 bg-white/10 text-xs text-white rounded"
                                        >{tech}</span
                                    >
                                {/each}
                            </div>
                        </div>
                    {/key}
                </div>
            </div>
        </section>

        <!-- CONCEPT C: THE "NEON ACCORDION" (Vertical Spotlight) -->
        <section class="pb-32">
            <div
                class="flex items-end justify-between mb-12 border-b border-white/10 pb-4"
            >
                <div>
                    <span class="text-emerald-500 font-mono text-xs mb-2 block"
                        >CONCEPT_C</span
                    >
                    <h2 class="text-4xl font-black uppercase tracking-tight">
                        Neon Accordion
                    </h2>
                </div>
            </div>

            <div
                class="flex flex-col gap-2"
                onmouseleave={() => (hoveredAccordion = 0)}
            >
                {#each experiences as exp, i}
                    <!-- svelte-ignore a11y_no_static_element_interactions -->
                    <div
                        class="group relative rounded-3xl overflow-hidden transition-all duration-500 ease-in-out border border-white/5
                        {hoveredAccordion === i
                            ? 'flex-[3] bg-emerald-950/20 border-emerald-500/50'
                            : 'flex-[1] bg-[#111] opacity-60 hover:opacity-100'}"
                        onmouseenter={() => (hoveredAccordion = i)}
                        style="height: {hoveredAccordion === i
                            ? '300px'
                            : '100px'}"
                    >
                        <!-- Glow Effect -->
                        {#if hoveredAccordion === i}
                            <div
                                class="absolute inset-0 bg-gradient-to-r from-emerald-500/10 to-transparent"
                            ></div>
                        {/if}

                        <div
                            class="relative z-10 p-8 h-full flex flex-col justify-center"
                        >
                            <!-- Header Row (Always Visible) -->
                            <div class="flex items-center justify-between">
                                <div class="flex items-center gap-6">
                                    <span
                                        class="text-4xl font-black italic text-white/10 group-hover:text-emerald-500/50 transition-colors"
                                        >0{3 - i}</span
                                    >
                                    <h3
                                        class="text-3xl font-bold text-white group-hover:text-emerald-400 transition-colors"
                                    >
                                        {exp.company}
                                    </h3>
                                </div>
                                <span
                                    class="font-mono text-xs text-gray-500 border border-white/10 px-3 py-1 rounded-full group-hover:bg-emerald-500 group-hover:text-black group-hover:border-emerald-500 transition-all"
                                >
                                    {exp.period}
                                </span>
                            </div>

                            <!-- Expanded Content -->
                            <div
                                class="mt-6 pl-16 overflow-hidden transition-all duration-500 {hoveredAccordion ===
                                i
                                    ? 'opacity-100 max-h-40'
                                    : 'opacity-0 max-h-0'}"
                            >
                                <h4 class="text-xl text-white mb-2">
                                    {exp.role}
                                </h4>
                                <p class="text-gray-400 text-lg max-w-2xl">
                                    {exp.description}
                                </p>

                                <div class="flex gap-3 mt-4">
                                    {#each exp.stack as tech}
                                        <div
                                            class="flex items-center gap-2 text-emerald-500 text-sm font-bold uppercase tracking-wider"
                                        >
                                            <Zap
                                                size={12}
                                                fill="currentColor"
                                            />
                                            {tech}
                                        </div>
                                    {/each}
                                </div>
                            </div>
                        </div>
                    </div>
                {/each}
            </div>
        </section>
    </div>
</div>

<style>
    @keyframes fadeInUp {
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    .hide-scrollbar::-webkit-scrollbar {
        display: none;
    }
    .hide-scrollbar {
        -ms-overflow-style: none;
        scrollbar-width: none;
    }
    .perspective-1000 {
        perspective: 1000px;
    }
</style>
