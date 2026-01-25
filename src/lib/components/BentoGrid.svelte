<script context="module">
    import { ArrowUpRight } from "lucide-svelte";
</script>

<script lang="ts">
    import {
        User,
        MapPin,
        Briefcase,
        Zap,
        Terminal,
        Code2,
        Globe,
        Sparkles,
    } from "lucide-svelte";
    import { onMount } from "svelte";
    import { reveal } from "$lib/actions/reveal";

    // Mouse Spotlight Effect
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

    /* Premium Stack Data */
    const stack = [
        {
            name: "SvelteKit",
            bg: "bg-[#FF3E00]/10",
            border: "border-[#FF3E00]/20",
            text: "text-[#FF3E00]",
            icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/svelte/svelte-plain.svg",
            invert: true,
        },
        {
            name: "Django",
            bg: "bg-[#092e20]/40",
            border: "border-[#092e20]",
            text: "text-emerald-400",
            icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/django/django-plain.svg",
            invert: true,
        },
        {
            name: "Tailwind",
            bg: "bg-[#38bdf8]/10",
            border: "border-[#38bdf8]/20",
            text: "text-[#38bdf8]",
            icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg",
            invert: false,
        },
        {
            name: "Python",
            bg: "bg-blue-500/10",
            border: "border-blue-500/20",
            text: "text-blue-400",
            icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-plain.svg",
            invert: true,
        },
        {
            name: "PostgreSQL",
            bg: "bg-indigo-500/10",
            border: "border-indigo-500/20",
            text: "text-indigo-400",
            icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-plain.svg",
            invert: true,
        },
        {
            name: "Docker",
            bg: "bg-sky-500/10",
            border: "border-sky-500/20",
            text: "text-sky-400",
            icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-plain.svg",
            invert: true,
        },
    ];
</script>

<section
    class="py-24 px-4 max-w-7xl mx-auto"
    on:mousemove={handleMouseMove}
    role="region"
    aria-label="Bento Grid"
>
    <!-- Spotlight Group -->
    <div class="grid grid-cols-1 md:grid-cols-6 gap-6 md:auto-rows-[180px]">
        <!-- 1. Bio Card (4 cols, 2 rows) -->
        <div
            bind:this={cards[0]}
            use:reveal={{ delay: 0 }}
            class="group md:col-span-4 md:row-span-2 relative rounded-[32px] bg-[#1a1a1a] border border-white/10 p-8 flex flex-col justify-between overflow-hidden spotlight-card"
        >
            <div class="spotlight-overlay"></div>
            <div
                class="absolute top-0 right-0 w-80 h-80 bg-brand-accent/5 rounded-full blur-[100px] -mr-20 -mt-20 pointer-events-none transition-opacity duration-300 group-hover:opacity-100 opacity-50"
            ></div>

            <div class="relative z-10">
                <div class="flex items-center gap-4 mb-6">
                    <div
                        class="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-brand-accent"
                    >
                        <Sparkles size={24} />
                    </div>
                    <h2
                        class="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400"
                    >
                        About Me
                    </h2>
                </div>
                <p class="text-gray-400 text-lg leading-relaxed max-w-2xl">
                    I forge <span class="text-white font-medium"
                        >high-performance digital products</span
                    >. Specializing in
                    <span class="text-brand-accent">SvelteKit</span>
                    and <span class="text-emerald-400">Django</span>, I bridge
                    the gap between rigorous backend logic and fluid,
                    motion-rich frontend interfaces.
                </p>
            </div>

            <div class="mt-auto pt-6 flex flex-wrap gap-2 relative z-10">
                <span
                    class="px-4 py-1.5 rounded-full bg-white/5 text-xs font-medium border border-white/5 hover:bg-white/10 transition-colors"
                    >🚀 Performance Obsessed</span
                >
                <span
                    class="px-4 py-1.5 rounded-full bg-white/5 text-xs font-medium border border-white/5 hover:bg-white/10 transition-colors"
                    >🎨 Pixel Perfect</span
                >
                <span
                    class="px-4 py-1.5 rounded-full bg-white/5 text-xs font-medium border border-white/5 hover:bg-white/10 transition-colors"
                    >🧠 System Architecture</span
                >
            </div>
        </div>

        <!-- 2. Experience (Moved to Top Right - 2 cols, 2 rows to match Bio height) -->
        <div
            bind:this={cards[1]}
            use:reveal={{ delay: 100 }}
            class="md:col-span-2 md:row-span-2 relative rounded-[32px] bg-[#1a1a1a] border border-white/10 p-8 flex flex-col items-center justify-center text-center overflow-hidden spotlight-card group"
        >
            <div class="spotlight-overlay"></div>
            <!-- Background Gradient Mesh -->
            <div
                class="absolute inset-0 bg-gradient-to-b from-transparent via-brand-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            ></div>

            <div
                class="w-20 h-20 rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center text-brand-accent mb-6 relative z-10 group-hover:scale-110 transition-transform duration-500 shadow-xl"
            >
                <Briefcase size={32} />
            </div>

            <div class="relative z-10">
                <h3 class="text-5xl font-bold text-white tracking-tighter mb-2">
                    5+
                </h3>
                <p
                    class="text-gray-400 font-medium uppercase tracking-widest text-sm"
                >
                    Years Experience
                </p>
                <div
                    class="mt-4 flex items-center justify-center gap-2 text-xs text-gray-500 bg-white/5 px-3 py-1 rounded-full w-fit mx-auto border border-white/5"
                >
                    <span
                        class="w-2 h-2 rounded-full bg-green-500 animate-pulse"
                    ></span>
                    Professional Dev
                </div>
            </div>
        </div>

        <!-- 3. Floating Testimonials (New - 3 cols, 2 rows) -->
        <div
            bind:this={cards[2]}
            use:reveal={{ delay: 200 }}
            class="md:col-span-3 md:row-span-2 relative rounded-[32px] bg-[#1a1a1a] border border-white/10 overflow-hidden spotlight-card flex items-center justify-center group"
        >
            <div class="spotlight-overlay"></div>

            <!-- Animated Floating Cards -->
            <div
                class="relative w-full h-full p-8 flex items-center justify-center"
            >
                <!-- Card 1 -->
                <div
                    class="absolute top-1/4 left-8 bg-[#252525] border border-white/10 p-4 rounded-xl shadow-2xl transform -rotate-6 transition-transform hover:scale-105 hover:-rotate-3 hover:z-20 w-56 animate-float-slow"
                >
                    <p class="text-gray-300 text-sm font-medium italic">
                        "Working with him was a game changer!"
                    </p>
                    <p class="text-gray-500 text-xs mt-3 text-right">
                        - @pranavnb
                    </p>
                </div>

                <!-- Card 2 -->
                <div
                    class="absolute bottom-1/4 right-8 bg-[#252525] border border-white/10 p-4 rounded-xl shadow-2xl transform rotate-3 transition-transform hover:scale-105 hover:rotate-1 hover:z-20 w-56 animate-float-delayed"
                >
                    <p class="text-gray-300 text-sm font-medium italic">
                        "Conversions increased by 200%."
                    </p>
                    <p class="text-gray-500 text-xs mt-3 text-right">
                        - @vijaynb
                    </p>
                </div>

                <!-- Center Text -->
                <div class="text-center relative z-0 opacity-30 mt-4">
                    <h3
                        class="text-3xl font-bold text-white uppercase tracking-widest"
                    >
                        Feedback
                    </h3>
                </div>
            </div>
        </div>

        <!-- 4. Open Source / Github (3 cols, 2 rows) - Updated Graph -->
        <a
            bind:this={cards[3]}
            use:reveal={{ delay: 250 }}
            href="https://github.com/Moueen-Togarvi"
            target="_blank"
            class="md:col-span-3 md:row-span-2 relative rounded-[32px] bg-[#0d1117] border border-white/10 p-8 flex flex-col justify-between overflow-hidden spotlight-card group cursor-pointer"
        >
            <div class="spotlight-overlay"></div>

            <!-- Top Header -->
            <div class="relative z-10 flex items-center justify-between">
                <div class="flex items-center gap-4">
                    <div
                        class="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center border border-white/5"
                    >
                        <img
                            src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg"
                            class="w-6 h-6 invert"
                            alt="GitHub"
                        />
                    </div>
                    <div>
                        <h3 class="text-xl font-bold text-white">
                            Open Source
                        </h3>
                        <p class="text-gray-400 text-xs">@Moueen-Togarvi</p>
                    </div>
                </div>
                <ArrowUpRight
                    class="text-gray-500 group-hover:text-white transition-colors"
                    size={20}
                />
            </div>

            <!-- Realistic Contribution Graph -->
            <div class="mt-8 relative z-10">
                <div
                    class="flex gap-[3px] opacity-70 group-hover:opacity-100 transition-opacity justify-end"
                >
                    {#each Array(16) as _, weekIndex}
                        <div class="flex flex-col gap-[3px]">
                            {#each Array(7) as _, dayIndex}
                                <div
                                    class={`w-2.5 h-2.5 rounded-[2px] transition-colors duration-300 hover:bg-[#39d353]`}
                                    style={`background-color: ${
                                        Math.random() > 0.7
                                            ? "#161b22"
                                            : Math.random() > 0.7
                                              ? "#0e4429"
                                              : Math.random() > 0.6
                                                ? "#006d32"
                                                : Math.random() > 0.5
                                                  ? "#26a641"
                                                  : "#39d353"
                                    }`}
                                ></div>
                            {/each}
                        </div>
                    {/each}
                </div>
                <div
                    class="flex items-center justify-between mt-3 text-[10px] text-gray-500"
                >
                    <span>Less</span>
                    <div class="flex gap-[2px]">
                        <div
                            class="w-2.5 h-2.5 rounded-[2px] bg-[#161b22]"
                        ></div>
                        <div
                            class="w-2.5 h-2.5 rounded-[2px] bg-[#0e4429]"
                        ></div>
                        <div
                            class="w-2.5 h-2.5 rounded-[2px] bg-[#006d32]"
                        ></div>
                        <div
                            class="w-2.5 h-2.5 rounded-[2px] bg-[#26a641]"
                        ></div>
                        <div
                            class="w-2.5 h-2.5 rounded-[2px] bg-[#39d353]"
                        ></div>
                    </div>
                    <span>More</span>
                </div>
            </div>
        </a>
    </div>
</section>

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
            800px circle at var(--mouse-x) var(--mouse-y),
            rgba(255, 255, 255, 0.06),
            transparent 40%
        );
        z-index: 2;
        transition: opacity 0.5s;
    }

    @keyframes float-slow {
        0%,
        100% {
            transform: translateY(0) rotate(-6deg);
        }
        50% {
            transform: translateY(-10px) rotate(-6deg);
        }
    }
    .animate-float-slow {
        animation: float-slow 6s ease-in-out infinite;
    }

    @keyframes float-delayed {
        0%,
        100% {
            transform: translateY(0) rotate(3deg);
        }
        50% {
            transform: translateY(-10px) rotate(3deg);
        }
    }
    .animate-float-delayed {
        animation: float-delayed 7s ease-in-out infinite 1s;
    }
</style>
