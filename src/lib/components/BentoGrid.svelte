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
        Mail,
        Download, // Import Download icon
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

    /* Testimonials Data & Typewriter Logic */
    const testimonials = [
        { quote: "Working with him was a game changer!", name: "@pranavnb" },
        { quote: "We Increased our conversions by 200%", name: "@vijaynb" },
        {
            quote: "Absolutely mind-blowing attention to detail.",
            name: "@sarah_des",
        },
        {
            quote: "Best developer I've worked with in years.",
            name: "@mike_builds",
        },
        {
            quote: "Delivered way ahead of schedule. 10/10.",
            name: "@alex_startups",
        },
    ];

    let displayQuote1 = "";
    let displayAuthor1 = "";
    let displayQuote2 = "";
    let displayAuthor2 = "";

    // Typewriter Effect Function
    function typeWriter(
        text: string,
        callback: (str: string) => void,
        speed = 30,
    ) {
        let i = 0;
        callback(""); // Clear first
        const interval = setInterval(() => {
            if (i < text.length) {
                callback(text.substring(0, i + 1));
                i++;
            } else {
                clearInterval(interval);
            }
        }, speed);
        return interval;
    }

    onMount(() => {
        let q1Index = 0;
        let q2Index = 1;

        // Initial Set
        displayQuote1 = testimonials[q1Index].quote;
        displayAuthor1 = testimonials[q1Index].name;
        displayQuote2 = testimonials[q2Index].quote;
        displayAuthor2 = testimonials[q2Index].name;

        // Cycle Logic for Card 1 (Every 6s)
        const timer1 = setInterval(() => {
            q1Index = (q1Index + 1) % testimonials.length;
            if (q1Index === q2Index)
                q1Index = (q1Index + 1) % testimonials.length; // Avoid duplicate

            // Clear and Type
            displayAuthor1 = testimonials[q1Index].name;
            typeWriter(
                testimonials[q1Index].quote,
                (str) => (displayQuote1 = str),
            );
        }, 6000);

        // Cycle Logic for Card 2 (Every 7s - Offset)
        const timer2 = setInterval(() => {
            q2Index = (q2Index + 1) % testimonials.length;
            if (q2Index === q1Index)
                q2Index = (q2Index + 1) % testimonials.length; // Avoid duplicate

            // Clear and Type
            displayAuthor2 = testimonials[q2Index].name;
            typeWriter(
                testimonials[q2Index].quote,
                (str) => (displayQuote2 = str),
            );
        }, 7000);

        return () => {
            clearInterval(timer1);
            clearInterval(timer2);
        };
    });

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
    <div class="grid grid-cols-1 md:grid-cols-6 gap-5 md:auto-rows-[140px]">
        <!-- 1. Bio Card (Swiss Split Layout - Charcoal & White) -->
        <div
            bind:this={cards[0]}
            use:reveal={{ delay: 0 }}
            class="group md:col-span-4 md:row-span-2 relative rounded-[32px] bg-[#181818] border border-white/5 flex flex-col md:flex-row overflow-hidden spotlight-card p-0"
        >
            <div class="spotlight-overlay"></div>

            <!-- LEFT SIDE: Identity & Status (40%) -->
            <div
                class="relative z-10 w-full md:w-[40%] p-8 flex flex-col justify-between border-b md:border-b-0 md:border-r border-white/5 bg-[#181818]"
            >
                <!-- Status -->
                <div class="flex items-center gap-2 mb-6">
                    <span class="relative flex h-2.5 w-2.5">
                        <span
                            class="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"
                        ></span>
                        <span
                            class="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"
                        ></span>
                    </span>
                    <span
                        class="text-xs font-bold text-gray-400 uppercase tracking-widest"
                        >Available</span
                    >
                </div>

                <!-- Identity -->
                <div>
                    <h1
                        class="text-5xl md:text-6xl font-black text-white leading-[0.9] tracking-tighter mb-4"
                    >
                        MOUEEN<br /><span class="text-gray-500">TOGARVI</span>
                    </h1>
                    <div class="h-1 w-12 bg-white mb-4"></div>
                    <p class="text-lg text-gray-300 font-medium leading-snug">
                        Full Stack Engineer<br />
                        <span class="text-gray-500 text-sm font-normal"
                            >Building scalable systems</span
                        >
                    </p>
                </div>

                <!-- Decorative Detail -->
                <div
                    class="hidden md:block text-[10px] text-gray-600 font-mono mt-auto"
                >
                    EST. 2024<br />PK / LHR
                </div>
            </div>

            <!-- RIGHT SIDE: Details & Actions (60%) -->
            <div
                class="relative z-10 w-full md:w-[60%] p-6 md:p-8 flex flex-col bg-[#161616]"
            >
                <!-- Info Pills (Reference Style - Minimalist - Charcoal #181818) -->
                <div class="grid grid-cols-2 gap-3 mb-auto">
                    <!-- Location -->
                    <div
                        class="p-4 rounded-2xl bg-[#181818] border border-white/5 flex flex-col justify-between hover:border-white/10 transition-colors"
                    >
                        <span
                            class="text-[10px] text-gray-500 font-medium uppercase tracking-wider"
                            >Based In</span
                        >
                        <div
                            class="flex items-center gap-2 text-sm text-white font-medium mt-2"
                        >
                            <MapPin size={14} class="text-white" /> Pakistan
                        </div>
                    </div>

                    <!-- Languages -->
                    <div
                        class="p-4 rounded-2xl bg-[#181818] border border-white/5 flex flex-col justify-between hover:border-white/10 transition-colors"
                    >
                        <span
                            class="text-[10px] text-gray-500 font-medium uppercase tracking-wider"
                            >Speaks</span
                        >
                        <div
                            class="flex items-center gap-2 text-sm text-white font-medium mt-2"
                        >
                            <Globe size={14} class="text-white" /> EN & UR
                        </div>
                    </div>

                    <!-- Stack -->
                    <div
                        class="p-4 rounded-2xl bg-[#181818] border border-white/5 flex flex-col justify-between hover:border-white/10 transition-colors"
                    >
                        <span
                            class="text-[10px] text-gray-500 font-medium uppercase tracking-wider"
                            >Stack</span
                        >
                        <div
                            class="flex items-center gap-2 text-sm text-white font-medium mt-2"
                        >
                            <Terminal size={14} class="text-white" /> SvelteKit
                        </div>
                    </div>

                    <!-- Focus -->
                    <div
                        class="p-4 rounded-2xl bg-[#181818] border border-white/5 flex flex-col justify-between hover:border-white/10 transition-colors"
                    >
                        <span
                            class="text-[10px] text-gray-500 font-medium uppercase tracking-wider"
                            >Focus</span
                        >
                        <div
                            class="flex items-center gap-2 text-sm text-white font-medium mt-2"
                        >
                            <Zap size={14} class="text-white" /> Architect
                        </div>
                    </div>
                </div>

                <!-- Spacer -->
                <div class="h-6"></div>

                <!-- Action Buttons (Email + CV Icon) -->
                <div class="grid grid-cols-2 gap-3">
                    <a
                        href="mailto:contact@moueen.dev"
                        class="flex items-center justify-center gap-2 py-3 rounded-xl bg-white text-black font-bold hover:bg-gray-200 transition-colors group/btn"
                    >
                        Email Me
                    </a>

                    <!-- Small CV Icon Button (Replacing WhatsApp) -->
                    <a
                        href="/resume.pdf"
                        target="_blank"
                        class="flex items-center justify-center gap-2 py-3 rounded-xl bg-[#050505] border border-white/10 text-white font-medium hover:bg-white/5 transition-colors group/cv"
                    >
                        <span>Resume</span>
                        <Download
                            size={16}
                            class="text-gray-400 group-hover/cv:text-white group-hover/cv:translate-y-0.5 transition-all"
                        />
                    </a>
                </div>
            </div>
        </div>

        <!-- 2. Experience (Massive, Transparent, Custom Height) -->
        <div
            bind:this={cards[1]}
            use:reveal={{ delay: 100 }}
            class="md:col-span-2 md:row-span-2 relative p-0 flex items-center justify-center overflow-visible spotlight-card group"
        >
            <!-- <div class="spotlight-overlay"></div> -->

            <!-- Massive Number Container (Centered & Full Height) -->
            <div
                class="flex-1 flex items-center justify-center h-full relative pl-0 md:pl-0"
            >
                <!-- Wrapper for Dot Positioning -->
                <div class="relative flex items-center justify-center">
                    <!-- The Dot (Ping Animation) -->
                    <!-- USER: Adjust 'top' and 'right' here to move the dot -->
                    <span
                        class="absolute -top-0.5 right-[20%] flex h-2.5 w-2.5 z-20"
                    >
                        <span
                            class="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00ff9d] opacity-75"
                        ></span>
                        <span
                            class="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#00ff9d] shadow-[0_0_25px_rgba(0,255,157,0.8)]"
                        ></span>
                    </span>

                    <h2
                        class="text-[180px] leading-[0.65] font-black text-white tracking-tighter relative z-10 flex items-start select-none"
                    >
                        5<span
                            class="text-white text-[100px] leading-none mt-4 ml-0"
                            >+</span
                        >
                    </h2>
                </div>
            </div>

            <!-- Vertical Label (Right Side - Reading Up) -->
            <div
                class="absolute right-15 top-25 -translate-y-1/2 rotate-180 text-right h-full flex items-center pointer-events-none"
                style="writing-mode: vertical-rl;"
            >
                <span
                    class="text-[12px] font-black tracking-[0.3em] text-white uppercase opacity-80"
                    >Years Experience</span
                >
            </div>
        </div>

        <!-- 3. Testimonials (Quote Cards with Cursors - Reference Style) -->
        <div
            bind:this={cards[2]}
            use:reveal={{ delay: 200 }}
            class="md:col-span-2 md:row-span-1 relative h-64 w-full overflow-visible group"
        >
            <!-- Animated Floating Cards -->
            <div
                class="relative w-full h-full flex items-center justify-center pointer-events-none"
            >
                <!-- Quote 1 (Top Left - Tilted Left) -->
                <div
                    class="absolute top-5 left-0 md:left-6 bg-[#181818] border border-white/10 p-6 rounded-2xl shadow-2xl transform -rotate-12 transition-transform hover:scale-105 hover:-rotate-6 hover:z-20 w-64 animate-float-slow pointer-events-auto group/card1"
                >
                    <p
                        class="text-white text-lg font-medium leading-relaxed mb-4 min-h-[84px]"
                    >
                        "{displayQuote1}"
                        <span class="animate-pulse">|</span>
                    </p>
                    <p class="text-gray-500 text-sm text-right">
                        {displayAuthor1}
                    </p>

                    <!-- Decorative Cursor -->
                    <svg
                        class="absolute -bottom-6 -right-6 w-8 h-8 text-white drop-shadow-lg transform rotate-180"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                        ><path
                            d="M12 2L1 21h22L12 2zm0 4.5l6 14H6l6-14z"
                            opacity="0"
                        /><path
                            d="M5.5 3.21V20.8c0 .45.54.67.85.35l4.86-4.86a.5.5 0 0 1 .35-.15h6.87a.45.45 0 0 0 .35-.73l-13.28-12.2a.5.5 0 0 0-.85.35z"
                        /></svg
                    >
                </div>

                <!-- Quote 2 (Bottom Right - Tilted Right) -->
                <div
                    class="absolute bottom-0 right-0 md:right-6 bg-[#181818] border border-white/10 p-6 rounded-2xl shadow-2xl transform rotate-6 transition-transform hover:scale-105 hover:rotate-3 hover:z-20 w-64 animate-float-delayed pointer-events-auto group/card2"
                >
                    <p
                        class="text-white text-lg font-medium leading-relaxed mb-4 min-h-[84px]"
                    >
                        "{displayQuote2}"
                        <span class="animate-pulse">|</span>
                    </p>
                    <p class="text-gray-500 text-sm text-right">
                        {displayAuthor2}
                    </p>

                    <!-- Decorative Cursor -->
                    <svg
                        class="absolute -top-6 -left-6 w-2 h-2 text-white drop-shadow-lg transform -rotate-12"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                        ><path
                            d="M5.5 3.21V20.8c0 .45.54.67.85.35l4.86-4.86a.5.5 0 0 1 .35-.15h6.87a.45.45 0 0 0 .35-.73l-13.28-12.2a.5.5 0 0 0-.85.35z"
                        /></svg
                    >
                </div>
            </div>
        </div>

        <!-- 4. Open Source (GitHub Style Graph + Stats Sidebar) -->
        <a
            bind:this={cards[3]}
            use:reveal={{ delay: 250 }}
            href="https://github.com/Moueen-Togarvi"
            target="_blank"
            class="md:col-span-4 md:row-span-2 relative rounded-[32px] bg-[#181818] border border-white/5 p-8 flex flex-col md:flex-row justify-between overflow-hidden spotlight-card group cursor-pointer gap-6"
        >
            <div class="spotlight-overlay"></div>

            <!-- Left Side: Header & Graph -->
            <div class="flex-1 flex flex-col justify-between min-w-0">
                <!-- Header (Reference Style) -->
                <div
                    class="relative z-10 flex flex-col items-start gap-3 mb-1 pl-1"
                >
                    <!-- Top Left: Title & Icon -->
                    <div class="flex items-center gap-2">
                        <img
                            src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg"
                            class="w-5 h-5 invert opacity-90"
                            alt="GitHub"
                        />
                        <span class="text-sm font-bold text-white tracking-wide"
                            >Open Source</span
                        >
                    </div>
                    <!-- Below: Handle & Stats -->
                    <div class="flex items-center gap-2 mt-3">
                        <span
                            class="text-xs text-gray-400 font-medium tracking-wide"
                            >@Moueen-Togarvi</span
                        >
                        <span class="text-[10px] text-gray-600">•</span>
                        <span class="text-[10px] text-gray-500"
                            >2,534 contributions</span
                        >
                    </div>
                </div>

                <!-- Month Labels -->
                <div
                    class="relative z-10 grid grid-cols-[repeat(12,1fr)] w-full mb-1 pl-4 mt-2"
                >
                    {#each ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] as month}
                        <span class="text-[9px] text-gray-500 font-medium"
                            >{month}</span
                        >
                    {/each}
                </div>

                <!-- The Graph -->
                <div class="relative z-10 flex gap-1 items-start w-full h-full">
                    <!-- Day Labels -->
                    <div class="flex flex-col gap-[3px] mt-[14px]">
                        <span class="text-[9px] text-gray-600 h-[10px]"></span>
                        <span class="text-[9px] text-gray-600 h-[10px]"
                            >Mon</span
                        >
                        <span class="text-[9px] text-gray-600 h-[10px]"></span>
                        <span class="text-[9px] text-gray-600 h-[10px]"
                            >Wed</span
                        >
                        <span class="text-[9px] text-gray-600 h-[10px]"></span>
                        <span class="text-[9px] text-gray-600 h-[10px]"
                            >Fri</span
                        >
                        <span class="text-[9px] text-gray-600 h-[10px]"></span>
                    </div>

                    <!-- Grid -->
                    <div class="flex-1 flex gap-[3px] overflow-hidden">
                        {#each Array(40) as _, weekIndex}
                            <div class="flex flex-col gap-[3px]">
                                {#each Array(7) as _, dayIndex}
                                    <div
                                        class="w-[10px] h-[10px] rounded-[2px] transition-all duration-500 hover:scale-125 hover:z-20"
                                        style={`background-color: ${
                                            Math.random() > 0.85
                                                ? "#262626"
                                                : Math.random() > 0.7
                                                  ? "#0e4429"
                                                  : Math.random() > 0.5
                                                    ? "#006d32"
                                                    : Math.random() > 0.3
                                                      ? "#26a641"
                                                      : "#39d353"
                                        }`}
                                    ></div>
                                {/each}
                            </div>
                        {/each}
                    </div>
                </div>

                <!-- Legend -->
                <div
                    class="relative z-10 flex items-center justify-end gap-2 mt-1"
                >
                    <span class="text-[10px] text-gray-500">Less</span>
                    <div class="flex gap-[2px]">
                        <div
                            class="w-[10px] h-[10px] rounded-[2px] bg-[#262626]"
                        ></div>
                        <div
                            class="w-[10px] h-[10px] rounded-[2px] bg-[#0e4429]"
                        ></div>
                        <div
                            class="w-[10px] h-[10px] rounded-[2px] bg-[#006d32]"
                        ></div>
                        <div
                            class="w-[10px] h-[10px] rounded-[2px] bg-[#26a641]"
                        ></div>
                        <div
                            class="w-[10px] h-[10px] rounded-[2px] bg-[#39d353]"
                        ></div>
                    </div>
                    <span class="text-[10px] text-gray-500">More</span>
                </div>
            </div>

            <!-- Right Side: Stats Sidebar -->
            <div class="w-20 flex flex-col gap-4 shrink-0 h-full">
                <!-- 1. Total Repos (Equal Height) -->
                <div
                    class="flex-1 bg-[#181818] border border-white/10 rounded-2xl p-2 flex flex-col items-center justify-center gap-2 group/stat1 hover:bg-white/5 transition-colors"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        class="w-6 h-6 text-gray-400 group-hover/stat1:text-white transition-colors"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        ><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path
                            d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"
                        ></path></svg
                    >
                    <span class="text-3xl font-bold text-white">42</span>
                    <span
                        class="text-[10px] text-gray-500 uppercase tracking-wider font-semibold"
                        >Repos</span
                    >
                </div>

                <!-- 2. Merged Repos (Equal Height) -->
                <div
                    class="flex-1 bg-[#181818] border border-white/10 rounded-2xl p-2 flex flex-col items-center justify-center gap-1 group/stat2 hover:bg-white/5 transition-colors"
                >
                    <div class="flex items-center gap-2">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            class="w-4 h-4 text-[#a371f7]"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            ><circle cx="18" cy="18" r="3"></circle><circle
                                cx="6"
                                cy="6"
                                r="3"
                            ></circle><path d="M6 21V9a9 9 0 0 0 9 9"
                            ></path></svg
                        >
                        <span class="text-xl font-bold text-white">128</span>
                    </div>
                    <span
                        class="text-[10px] text-gray-500 uppercase tracking-wider font-semibold"
                        >Merged</span
                    >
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
            600px circle at var(--mouse-x) var(--mouse-y),
            rgba(255, 255, 255, 0.04),
            transparent 40%
        );
        z-index: 2;
        transition: opacity 0.5s;
    }

    @keyframes gradient-slow {
        0% {
            background-position: 0% 50%;
        }
        50% {
            background-position: 100% 50%;
        }
        100% {
            background-position: 0% 50%;
        }
    }
    .animate-gradient-slow {
        animation: gradient-slow 15s ease infinite;
    }

    @keyframes spin-slow {
        to {
            transform: rotate(360deg);
        }
    }
    .animate-spin-slow {
        animation: spin-slow 8s linear infinite;
    }
</style>
