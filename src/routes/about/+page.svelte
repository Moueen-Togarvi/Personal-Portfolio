<script lang="ts">
    import {
        Code,
        Zap,
        Users,
        Award,
        BookOpen,
        Coffee,
        Briefcase,
        Cpu,
        Server,
        Globe,
        Sparkles,
    } from "lucide-svelte";
    import { onMount } from "svelte";
    import { reveal } from "$lib/actions/reveal";
    import { fly } from "svelte/transition";
    import { quintOut } from "svelte/easing";
    import Typewriter from "$lib/components/Typewriter.svelte";

    // Custom Particle Transition from BentoGrid
    function particle(node: Element, { duration = 800 }) {
        return {
            duration,
            css: (t: number) => {
                const eased = quintOut(t);
                return `
                    transform: scale(${1.5 - 0.5 * eased}) translateY(${10 - 10 * eased}px);
                    opacity: ${eased};
                    filter: blur(${12 - 12 * eased}px);
                `;
            },
        };
    }

    // Mouse Spotlight Effect Logic
    let cards: HTMLElement[] = [];
    function handleMouseMove(e: MouseEvent) {
        cards.forEach((card) => {
            if (!card) return;
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty("--mouse-x", `${x}px`);
            card.style.setProperty("--mouse-y", `${y}px`);
        });
    }

    // Real-time Clock
    let currentTime = "";
    function updateTime() {
        currentTime = new Intl.DateTimeFormat("en-US", {
            timeZone: "Asia/Karachi",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: true,
        }).format(new Date());
    }

    onMount(() => {
        updateTime();
        const timeInterval = setInterval(updateTime, 1000);
        return () => clearInterval(timeInterval);
    });

    const stats = [
        {
            label: "Lines of Code",
            value: "500K+",
            icon: Code,
            color: "text-brand-accent",
            shadow: "shadow-brand-accent/20",
        },
        {
            label: "Projects Shipped",
            value: "50+",
            icon: Zap,
            color: "text-amber-400",
            shadow: "shadow-amber-500/20",
        },
        {
            label: "Happy Clients",
            value: "30+",
            icon: Users,
            color: "text-purple-400",
            shadow: "shadow-purple-500/20",
        },
        {
            label: "Cups of Coffee",
            value: "∞",
            icon: Coffee,
            color: "text-orange-400",
            shadow: "shadow-orange-500/20",
        },
    ];

    const skills = [
        {
            category: "Frontend",
            icon: Globe,
            items: [
                "SvelteKit",
                "Three.js",
                "TailwindCSS",
                "TypeScript",
                "React",
            ],
        },
        {
            category: "Backend",
            icon: Server,
            items: ["Django", "PostgreSQL", "Node.js", "Redis", "Docker"],
        },
        {
            category: "Core",
            icon: Cpu,
            items: [
                "Systems Design",
                "API Arch",
                "Performance",
                "UI/UX",
                "Git",
            ],
        },
    ];

    const experience = [
        {
            role: "Senior Full Stack Developer",
            company: "Tech Innovations Inc.",
            period: "2022 - Present",
            description:
                "Leading development of enterprise SaaS platforms using SvelteKit and Django.",
        },
        {
            role: "Frontend Developer",
            company: "Creative Digital Agency",
            period: "2020 - 2022",
            description:
                "Built interactive web experiences for Fortune 500 clients with focus on performance.",
        },
        {
            role: "Junior Developer",
            company: "Startup Labs",
            period: "2018 - 2020",
            description:
                "Developed MVPs and prototypes for early-stage startups in the fintech space.",
        },
    ];
</script>

<svelte:head>
    <title>About - Moueen Togarvi</title>
    <meta
        name="description"
        content="Moueen Togarvi - Full Stack Developer & Digital Architect"
    />
</svelte:head>

<div
    class="min-h-screen pt-32 pb-24 px-4 bg-brand-black relative overflow-hidden"
    on:mousemove={handleMouseMove}
    role="region"
    aria-label="About Page"
>
    <!-- Subtle Background Accents (Highly Transparent) -->
    <div
        class="absolute top-0 left-1/4 w-[500px] h-[500px] bg-brand-accent/2 blur-[120px] rounded-full -z-10 animate-pulse"
    ></div>
    <div
        class="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-emerald-500/2 blur-[150px] rounded-full -z-10"
    ></div>

    <div class="max-w-7xl mx-auto relative z-10">
        <!-- Hero Section: The Architect's Brand -->
        <div class="mb-24 text-center" in:particle={{ duration: 1000 }}>
            <div
                class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-brand-accent/20 bg-brand-accent/5 text-[10px] md:text-sm mb-8 text-brand-accent uppercase tracking-[0.2em] font-black"
            >
                <span class="relative flex h-2 w-2">
                    <span
                        class="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-accent opacity-75"
                    ></span>
                    <span
                        class="relative inline-flex rounded-full h-2 w-2 bg-brand-accent"
                    ></span>
                </span>
                The Story Behind the Code
            </div>
            <h1
                class="text-6xl md:text-8xl font-black mb-8 tracking-tighter leading-[0.9] text-white"
            >
                Architecting <br />
                <span
                    class="font-serif italic font-light tracking-tight bg-gradient-to-r from-white via-gray-400 to-white bg-clip-text text-transparent pb-4 inline-block"
                >
                    <Typewriter
                        words={[
                            "Digital Worlds",
                            "Future Systems",
                            "Premium UX",
                        ]}
                    />
                </span>
            </h1>
        </div>

        <!-- Main Bento Grid -->
        <div
            class="grid grid-cols-1 lg:grid-cols-12 gap-5 auto-rows-[minmax(200px,auto)]"
        >
            <!-- 1. The Narrative (Oversized Narrative) -->
            <div
                bind:this={cards[0]}
                use:reveal={{ delay: 0 }}
                class="lg:col-span-8 lg:row-span-2 rounded-[40px] bg-brand-charcoal border border-white/5 p-10 md:p-14 flex flex-col justify-center group relative overflow-hidden transition-all duration-500 hover:border-brand-accent/20 spotlight-card"
            >
                <div class="spotlight-overlay"></div>
                <div
                    class="absolute top-0 right-0 w-64 h-64 bg-brand-accent/5 blur-[80px] rounded-full group-hover:bg-brand-accent/10 transition-colors"
                ></div>

                <div class="relative z-10">
                    <div class="flex items-center justify-between mb-8">
                        <h2
                            class="text-sm font-black text-brand-accent uppercase tracking-widest flex items-center gap-3"
                        >
                            <Sparkles size={16} /> Who I Am
                        </h2>
                        <!-- Real-time Clock Ported from Bento -->
                        <div
                            class="text-[10px] text-gray-600 font-mono text-right leading-tight"
                        >
                            PK / LHR<br />
                            <span
                                class="text-brand-accent font-black tracking-widest"
                                >{currentTime}</span
                            >
                        </div>
                    </div>

                    <div
                        class="space-y-8 text-2xl md:text-3xl font-medium text-gray-300 leading-tight tracking-tight"
                    >
                        <p>
                            I'm <span class="text-white font-bold"
                                >Moueen Togarvi</span
                            >, a Full Stack Engineer dedicated to the craft of
                            <span class="text-brand-accent italic"
                                >Exceptional Web Experiences.</span
                            >
                        </p>
                        <p class="opacity-60 text-xl font-normal max-w-2xl">
                            With over 5 years of engineering expertise, I bridge
                            the gap between complex system design and
                            high-fidelity user aesthetics. I don't just build
                            websites; I architect digital environments that
                            perform and inspire.
                        </p>
                        <div class="flex gap-4 pt-4">
                            <button
                                class="px-8 py-4 bg-brand-accent text-white rounded-full text-sm font-black uppercase tracking-widest hover:scale-105 transition-transform shadow-xl shadow-brand-accent/20"
                            >
                                Start a Project
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <!-- 2. Fast Stats (Vertical Stack) -->
            <div class="lg:col-span-4 lg:row-span-2 grid grid-cols-1 gap-5">
                {#each stats as stat, i}
                    <div
                        bind:this={cards[i + 1]}
                        use:reveal={{ delay: 100 + i * 50 }}
                        class="p-6 rounded-[32px] bg-brand-charcoal border border-white/5 flex items-center justify-between group hover:bg-white/5 hover:border-white/10 transition-all duration-300 relative overflow-hidden spotlight-card"
                    >
                        <div class="spotlight-overlay"></div>
                        <div class="flex items-center gap-4 relative z-10">
                            <div
                                class="p-4 rounded-2xl bg-white/5 border border-white/5 {stat.shadow} transition-shadow duration-500"
                            >
                                <svelte:component
                                    this={stat.icon}
                                    size={20}
                                    class={stat.color}
                                />
                            </div>
                            <span
                                class="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]"
                                >{stat.label}</span
                            >
                        </div>
                        <span
                            class="text-3xl font-black text-white relative z-10"
                            >{stat.value}</span
                        >
                    </div>
                {/each}
            </div>

            <!-- 3. Technical Arsenal (Skills) -->
            <div
                bind:this={cards[stats.length + 1]}
                use:reveal={{ delay: 300 }}
                class="lg:col-span-12 rounded-[40px] bg-brand-charcoal border border-white/5 p-10 md:p-14 group transition-all duration-500 hover:border-brand-accent/20 relative overflow-hidden spotlight-card"
            >
                <div class="spotlight-overlay"></div>
                <h2
                    class="text-sm font-black text-brand-accent uppercase tracking-widest mb-12 flex items-center gap-3 relative z-10"
                >
                    <Award size={16} /> Technical Arsenal
                </h2>
                <div
                    class="grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10"
                >
                    {#each skills as skillSet}
                        <div class="space-y-6">
                            <div class="flex items-center gap-3">
                                <div
                                    class="p-3 rounded-xl bg-brand-accent/10 border border-brand-accent/20"
                                >
                                    <svelte:component
                                        this={skillSet.icon}
                                        size={18}
                                        class="text-brand-accent"
                                    />
                                </div>
                                <h3 class="text-xl font-bold text-white">
                                    {skillSet.category}
                                </h3>
                            </div>
                            <div class="flex flex-wrap gap-2">
                                {#each skillSet.items as item}
                                    <span
                                        class="px-4 py-2 rounded-xl bg-white/5 border border-white/5 text-sm text-gray-400 font-medium hover:border-brand-accent/30 hover:text-white transition-all cursor-default"
                                    >
                                        {item}
                                    </span>
                                {/each}
                            </div>
                        </div>
                    {/each}
                </div>
            </div>

            <!-- 4. The Journey (Experience) -->
            <div
                bind:this={cards[stats.length + 2]}
                use:reveal={{ delay: 400 }}
                class="lg:col-span-12 rounded-[40px] bg-brand-charcoal border border-white/5 p-10 md:p-14 group transition-all duration-500 hover:border-brand-accent/20 relative overflow-hidden spotlight-card"
            >
                <div class="spotlight-overlay"></div>
                <div
                    class="flex items-center justify-between mb-12 relative z-10"
                >
                    <h2
                        class="text-sm font-black text-brand-accent uppercase tracking-widest flex items-center gap-3"
                    >
                        <Briefcase size={16} /> The Journey
                    </h2>
                </div>
                <div class="space-y-6 relative z-10">
                    {#each experience as job}
                        <div
                            class="relative p-8 rounded-3xl bg-white/5 border border-white/5 hover:border-brand-accent/20 transition-all flex flex-col md:flex-row md:items-center justify-between gap-6 group/item shadow-2xl"
                        >
                            <div class="space-y-2">
                                <div
                                    class="flex flex-col md:flex-row md:items-center gap-2 md:gap-4"
                                >
                                    <h3
                                        class="text-2xl font-bold text-white group-hover/item:text-brand-accent transition-colors"
                                    >
                                        {job.role}
                                    </h3>
                                    <span
                                        class="hidden md:block w-1.5 h-1.5 rounded-full bg-brand-accent"
                                    ></span>
                                    <span
                                        class="text-brand-accent font-black uppercase tracking-widest text-[10px]"
                                        >{job.company}</span
                                    >
                                </div>
                                <p
                                    class="text-gray-400 text-sm max-w-2xl leading-relaxed"
                                >
                                    {job.description}
                                </p>
                            </div>
                            <div class="shrink-0 text-right">
                                <span
                                    class="px-4 py-2 rounded-full bg-black/40 border border-white/5 text-[10px] font-black text-gray-500 uppercase tracking-widest transition-colors group-hover/item:border-brand-accent/30 group-hover/item:text-brand-accent"
                                >
                                    {job.period}
                                </span>
                            </div>
                        </div>
                    {/each}
                </div>
            </div>
        </div>
    </div>
</div>

<style>
    .spotlight-card {
        --mouse-x: 0px;
        --mouse-y: 0px;
    }

    .spotlight-overlay {
        position: absolute;
        inset: 0;
        pointer-events: none;
        background: radial-gradient(
            600px circle at var(--mouse-x) var(--mouse-y),
            rgba(255, 255, 255, 0.04),
            transparent 40%
        );
        z-index: 2;
        transition: opacity 0.5s;
    }

    /* Premium Hover Glows */
    .shadow-brand-accent\/20 {
        box-shadow: 0 0 20px rgba(16, 185, 129, 0.1);
    }

    div:hover > .shadow-brand-accent\/20 {
        box-shadow: 0 0 30px rgba(16, 185, 129, 0.2);
    }
</style>
