<script module>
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
        Download,
        Copy,
        Check,
        Calendar,
        Clock,
    } from "lucide-svelte";
    import { onMount } from "svelte";
    import { reveal } from "$lib/actions/reveal";
    import { fly, fade } from "svelte/transition";
    import { quintOut } from "svelte/easing";
    import { scaleFade, slideFade, flip3D } from "$lib/utils/transitions";
    import Counter from "$lib/components/Counter.svelte";
    import Typewriter from "$lib/components/Typewriter.svelte";
    import Separator from "$lib/components/Separator.svelte";

    let { data } = $props();

    // Reactive derivations from data prop to follow Svelte 5 best practices
    const profile = $derived(data.profile);
    const skills = $derived(data.skills || []);
    const specialties = $derived(data.specialties || []);
    const headlineWords = $derived(data.headlineWords || []);
    const blogPosts = $derived(data.blogPosts || []);

    // Custom Particle Transition
    function particle(node: Element, { duration = 800 }) {
        return {
            duration,
            css: (t: number) => {
                const eased = quintOut(t);
                // "Assemble from dust": Large scale, blurry, transparent -> Normal
                return `
                    transform: scale(${1.5 - 0.5 * eased}) translateY(${10 - 10 * eased}px);
                    opacity: ${eased};
                    filter: blur(${12 - 12 * eased}px);
                `;
            },
        };
    }

    // Mouse Spotlight Effect
    let cards: HTMLElement[] = $state([]);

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

    /* Roles Animation Data (Reactive) */
    const roles = $derived(
        specialties.length > 0
            ? specialties.map((s: any) => ({
                  title: s.title,
                  subtitle: s.subtitle || "Building scalable systems",
              }))
            : [
                  {
                      title: profile?.authorRole || "Full Stack Engineer",
                      subtitle: "Building scalable systems",
                  },
                  {
                      title: "Systems Architect",
                      subtitle: "Architecting the future",
                  },
                  {
                      title: "Problem Solver",
                      subtitle: "Optimizing for performance",
                  },
              ],
    );
    let currentRoleIndex = $state(0);
    let currentStackIndex = $state(0);

    /* Focus Areas Data (Derived from Skills) */
    const focusAreas = $derived(
        skills.length > 0
            ? skills.slice(0, 4).map((s: any) => s.name)
            : ["Architect", "Systems", "Performance", "UI/UX"],
    );
    let currentFocusIndex = $state(0);

    /* 3D Particle Hand Data */
    let handParticles: Array<{
        x: number;
        y: number;
        r: number;
        opacity: number;
        delay: number;
    }> = $state([]);

    function generateHandParticles() {
        const particles = [];
        const areas = [
            { x: 30, y: 50, w: 40, h: 40, count: 60 }, // Palm
            { x: 20, y: 25, w: 10, h: 30, count: 20 }, // Pinky
            { x: 35, y: 15, w: 12, h: 40, count: 25 }, // Ring
            { x: 55, y: 10, w: 12, h: 45, count: 25 }, // Middle
            { x: 75, y: 15, w: 12, h: 40, count: 25 }, // Index
            { x: 90, y: 50, w: 20, h: 15, count: 20 }, // Thumb Base
        ];

        for (const area of areas) {
            for (let i = 0; i < area.count; i++) {
                const depth = Math.random(); // 0 to 1 (Foreground to Background)
                particles.push({
                    x: area.x + Math.random() * area.w,
                    y: area.y + Math.random() * area.h,
                    r: 0.5 + Math.random() * 1.5, // Variable radius (0.5 to 2)
                    opacity: 0.3 + depth * 0.7, // Brighter in front
                    delay: Math.random() * 2000, // Random flicker
                });
            }
        }
        return particles;
    }
    handParticles = generateHandParticles();

    /* Experience Count-up logic */
    let displayExperience = $state(0);
    const targetExperience = $derived(
        parseInt(profile?.experience?.split(" ")[0] || "5"),
    );

    /* Real-time Clock Data */
    let currentTime = $state("");

    function updateTime() {
        currentTime = new Intl.DateTimeFormat("en-US", {
            timeZone: profile?.timezone || "UTC",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: true,
        }).format(new Date());
    }

    /* Testimonials Data (Dynamic) */
    const displayTestimonials = $derived(
        data.testimonials?.length > 0
            ? data.testimonials
            : [
                  {
                      text: "Working with him was a game changer!",
                      name: "@client",
                  },
                  { text: "Exceeded all expectations.", name: "@user" },
              ],
    );

    let displayQuote1 = $state("");
    let displayAuthor1 = $state("");
    let displayQuote2 = $state("");
    let displayAuthor2 = $state("");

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

    /* Animation Management */
    $effect(() => {
        // Clock
        updateTime();
        const timeInterval = setInterval(updateTime, 1000);

        // Experience Count-up (Reactive to target change)
        displayExperience = 0; // Reset on change
        const countInterval = setInterval(() => {
            if (displayExperience < targetExperience) {
                displayExperience++;
            } else {
                clearInterval(countInterval);
            }
        }, 100);

        // Roles Loop
        const roleInterval = setInterval(() => {
            if (roles.length > 0) {
                currentRoleIndex = (currentRoleIndex + 1) % roles.length;
            }
        }, 4000);

        // Stack Loop
        const stackInterval = setInterval(() => {
            if (skills.length > 0) {
                currentStackIndex = (currentStackIndex + 1) % skills.length;
            }
        }, 2500);

        // Focus Loop
        const focusInterval = setInterval(() => {
            if (focusAreas.length > 0) {
                currentFocusIndex = (currentFocusIndex + 1) % focusAreas.length;
            }
        }, 2000);

        // Testimonials Logic
        let q1Index = 0;
        let q2Index = 1;

        // Reactive Initialization
        const getQuote = (idx: number) => {
            const t = displayTestimonials[idx];
            return t?.text || t?.quote || "Excellent work!";
        };
        const getAuthor = (idx: number) =>
            displayTestimonials[idx]?.name || "@client";

        if (displayTestimonials.length > 0) {
            displayQuote1 = getQuote(0);
            displayAuthor1 = getAuthor(0);
            if (displayTestimonials.length > 1) {
                displayQuote2 = getQuote(1);
                displayAuthor2 = getAuthor(1);
            }
        } else {
            displayQuote1 = "Excellent work!";
            displayAuthor1 = "@client";
            displayQuote2 = "Highly recommended.";
            displayAuthor2 = "@user";
        }

        const timer1 = setInterval(() => {
            if (displayTestimonials.length > 1) {
                q1Index = (q1Index + 1) % displayTestimonials.length;
                if (q1Index === q2Index)
                    q1Index = (q1Index + 1) % displayTestimonials.length;
                displayAuthor1 = getAuthor(q1Index);
                typeWriter(getQuote(q1Index), (str) => (displayQuote1 = str));
            }
        }, 6000);

        const timer2 = setInterval(() => {
            if (displayTestimonials.length > 1) {
                q2Index = (q2Index + 1) % displayTestimonials.length;
                if (q2Index === q1Index)
                    q2Index = (q2Index + 1) % displayTestimonials.length;
                displayAuthor2 = getAuthor(q2Index);
                typeWriter(getQuote(q2Index), (str) => (displayQuote2 = str));
            }
        }, 7000);

        return () => {
            clearInterval(timeInterval);
            clearInterval(countInterval);
            clearInterval(roleInterval);
            clearInterval(stackInterval);
            clearInterval(focusInterval);
            clearInterval(timer1);
            clearInterval(timer2);
        };
    });

    /* Copy Email Functionality */
    let copied = $state(false);
    const email = $derived(profile?.email || "contact@moueen.dev");

    function copyEmail() {
        navigator.clipboard.writeText(email);
        copied = true;
        setTimeout(() => {
            copied = false;
        }, 2000);
    }

    /* Experience Data (Hardcoded for now) */
    const experienceLog = [
        {
            company: "Full Stack Lab",
            role: "Lead Developer",
            period: "2023 - Present",
            description:
                "Architecting high-performance systems and leading agile teams.",
            tech: ["SvelteKit", "Node.js", "PostgreSQL"],
        },
        {
            company: "Creative Agency",
            role: "Senior Engineer",
            period: "2021 - 2023",
            description:
                "Built scalable web apps and interactive UI experiences.",
            tech: ["React", "TypeScript", "Tailwind"],
        },
        {
            company: "Tech Start-up",
            role: "Software Developer",
            period: "2019 - 2021",
            description:
                "Developed core product features and API integrations.",
            tech: ["Vue.js", "Python", "Docker"],
        },
    ];

    /* Categorized Skills for Detailed View */
    const categories = $derived([
        ...new Set(skills.map((s: any) => s.category)),
    ]);
    const getSkillsByCategory = (cat: string) =>
        skills.filter((s: any) => s.category === cat);
</script>

<svelte:head>
    <title>About | Moueen Togarvi</title>
</svelte:head>

<div
    class="min-h-screen pt-32 pb-24 px-4 bg-brand-black relative overflow-hidden"
    onmousemove={handleMouseMove}
    role="main"
    aria-label="About Page"
>
    <!-- Background Accents -->
    <div
        class="absolute top-0 left-1/4 w-[500px] h-[500px] bg-brand-accent/2 blur-[120px] rounded-full -z-10 animate-pulse"
    ></div>
    <div
        class="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-emerald-500/2 blur-[150px] rounded-full -z-10"
    ></div>

    <div class="max-w-7xl mx-auto relative z-10">
        <!-- Hero Section -->
        <div class="mb-24 text-center" in:particle={{ duration: 1000 }}>
            <div class="flex justify-center mb-6">
                <span
                    class="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-500 font-bold tracking-widest uppercase flex items-center gap-2"
                >
                    <span class="relative flex h-2 w-2">
                        <span
                            class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"
                        ></span>
                        <span
                            class="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"
                        ></span>
                    </span>
                    About
                </span>
            </div>
            <h1
                class="text-5xl md:text-7xl font-black mb-6 tracking-tighter leading-[0.9] text-white"
            >
                <span
                    class="font-serif italic font-light tracking-tight bg-gradient-to-r from-white via-gray-400 to-white bg-clip-text text-transparent pb-4 inline-block"
                >
                    <Typewriter
                        words={headlineWords.length > 0
                            ? headlineWords.map((w: any) => w.text)
                            : [
                                  "Digital Worlds",
                                  "Future Systems",
                                  "Premium UX",
                              ]}
                    />
                </span>
            </h1>
            <p
                class="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto leading-relaxed"
            >
                Crafting scalable applications and immersive digital experiences
                with a focus on performance, design, and user-centric
                engineering.
            </p>
        </div>

        <!-- Spotlight Group (The Bento Grid) -->
        <div class="grid grid-cols-1 md:grid-cols-6 gap-5 md:auto-rows-[140px]">
            <!-- 1. Bio Card (Swiss Split Layout - Charcoal & White) -->
            <div
                bind:this={cards[0]}
                use:reveal={{ delay: 0 }}
                class="group md:col-span-4 md:row-span-2 relative rounded-[32px] bg-brand-charcoal hover:bg-white/5 border border-white/5 flex flex-col md:flex-row overflow-hidden spotlight-card p-0 transition-colors duration-300"
            >
                <div class="spotlight-overlay"></div>

                <!-- LEFT SIDE: Identity & Status (40%) -->
                <div
                    class="relative z-10 w-full md:w-[40%] p-8 flex flex-col justify-between border-b md:border-b-0 md:border-r border-white/5 bg-brand-charcoal"
                >
                    <!-- Status -->
                    <div class="flex items-center gap-2 mb-2">
                        <span class="relative flex h-2.5 w-2.5">
                            <span
                                class="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"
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
                            class="text-5xl md:text-6xl font-black text-white leading-[0.9] tracking-tighter mb-2"
                        >
                            {profile?.name?.split(" ")[0] || "MOUEEN"}<br
                            /><span class="text-gray-500"
                                >{profile?.name?.split(" ")[1] ||
                                    "TOGARVI"}</span
                            >
                        </h1>
                        <div
                            class="h-1 w-12 bg-white mb-2 animate-bounce-x"
                        ></div>

                        <!-- Animated Roles (Hide & Seek / Lazy Loop) -->
                        <div class="relative h-12 overflow-hidden mb-2">
                            {#key currentRoleIndex}
                                <div
                                    in:fly={{
                                        y: 20,
                                        duration: 800,
                                        delay: 200,
                                    }}
                                    out:fly={{ y: -20, duration: 800 }}
                                    class="absolute top-0 left-0"
                                >
                                    <p
                                        class="text-lg text-gray-300 font-medium leading-snug"
                                    >
                                        {roles[currentRoleIndex].title}<br />
                                        <span
                                            class="text-emerald-500 text-sm font-normal"
                                        >
                                            {roles[currentRoleIndex].subtitle}
                                        </span>
                                    </p>
                                </div>
                            {/key}
                        </div>

                        <!-- Decorative Detail (Real-time Clock) -->
                        <div class="hidden md:flex flex-col items-start gap-1">
                            <span
                                class="px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[10px] text-emerald-500 font-bold font-mono"
                            >
                                PK / LHR
                            </span>
                            <span
                                class="text-[10px] text-gray-400 font-semibold font-mono pl-1"
                                >{currentTime}</span
                            >
                        </div>
                    </div>
                </div>

                <!-- RIGHT SIDE: Details & Actions (60%) -->
                <div
                    class="relative z-10 w-full md:w-[60%] p-6 md:p-8 flex flex-col bg-brand-black"
                >
                    <!-- Info Pills (Reference Style - Minimalist - Charcoal) -->
                    <div class="grid grid-cols-2 gap-3 mb-auto">
                        <!-- Location -->
                        <div
                            class="p-4 rounded-2xl bg-brand-charcoal border border-white/5 flex flex-col justify-between hover:bg-white/5 hover:border-white/10 transition-colors"
                        >
                            <span
                                class="text-[10px] text-gray-500 font-medium uppercase tracking-wider"
                                >Based In</span
                            >
                            <div
                                class="flex items-center gap-2 text-sm text-white font-medium mt-2 relative"
                            >
                                <div class="relative">
                                    <MapPin
                                        size={14}
                                        class="text-white relative z-10"
                                    />
                                </div>
                                {profile?.location || "Pakistan"}
                                <!-- Mini Waving Flag -->
                                <svg
                                    class="w-5 h-3.5 ml-1 animate-flag-wave origin-left shadow-sm rounded-sm shrink-0"
                                    viewBox="0 0 60 40"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <rect
                                        width="60"
                                        height="40"
                                        fill="#115740"
                                    />
                                    <rect width="15" height="40" fill="white" />
                                    <path
                                        d="M42.4 20.25C42.4 24.3921 39.0421 27.75 34.9 27.75C30.7579 27.75 27.4 24.3921 27.4 20.25C27.4 16.1079 30.7579 12.75 34.9 12.75C35.808 12.75 36.6773 12.9113 37.4851 13.2091C36.7216 12.4332 35.6669 11.9565 34.509 11.9565C31.5434 11.9565 29.1394 14.3605 29.1394 17.3261C29.1394 20.2917 31.5434 22.6957 34.509 22.6957C36.8354 22.6957 38.8082 21.2155 39.59 19.1417C40.6975 19.1417 41.6702 19.5539 42.4 20.25Z"
                                        fill="white"
                                    />
                                    <path
                                        d="M38.7493 16.29C38.7493 17.0628 38.1228 17.6893 37.35 17.6893C36.5772 17.6893 35.9507 17.0628 35.9507 16.29C35.9507 15.5173 36.5772 14.8908 37.35 14.8908C38.1228 14.8908 38.7493 15.5173 38.7493 16.29Z"
                                        fill="white"
                                    />
                                    <path
                                        d="M41.5 20L40.0305 20.8452L40.3807 19.2017L39.1394 18.083L40.8197 17.9109L41.5 16.375L42.1803 17.9109L43.8606 18.083L42.6193 19.2017L42.9695 20.8452L41.5 20Z"
                                        fill="white"
                                    />
                                </svg>
                            </div>
                        </div>

                        <!-- Languages -->
                        <div
                            class="p-4 rounded-2xl bg-brand-charcoal border border-white/5 flex flex-col justify-between hover:bg-white/5 hover:border-white/10 transition-colors"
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

                        <!-- Merged Stack Experience Card -->
                        <div
                            class="col-span-2 p-5 rounded-2xl bg-brand-charcoal border border-white/5 flex items-center justify-between relative overflow-hidden group h-[88px] hover:bg-white/5 transition-colors"
                        >
                            <span
                                class="absolute top-2 left-4 text-[9px] text-gray-600 font-bold uppercase tracking-widest z-10"
                                >Stack Experience</span
                            >

                            <div
                                class="w-full flex items-center justify-between mt-3 px-1"
                            >
                                <!-- Left: Stack Info (Grid for overlap) -->
                                <div class="grid grid-cols-1 items-center">
                                    {#key currentStackIndex}
                                        <div
                                            in:fade={{ duration: 600 }}
                                            out:fade={{ duration: 600 }}
                                            class="col-start-1 row-start-1 flex items-center gap-3"
                                        >
                                            {#if skills[currentStackIndex]?.icon}
                                                {#if skills[currentStackIndex].icon.startsWith("http")}
                                                    <img
                                                        src={skills[
                                                            currentStackIndex
                                                        ].icon}
                                                        class={`w-6 h-6 object-contain ${skills[currentStackIndex].invertIcon ? "invert brightness-0" : ""}`}
                                                        alt={skills[
                                                            currentStackIndex
                                                        ].name}
                                                    />
                                                {:else}
                                                    <span class="text-2xl"
                                                        >{skills[
                                                            currentStackIndex
                                                        ].icon}</span
                                                    >
                                                {/if}
                                            {/if}
                                            <h3
                                                class="text-xl font-bold text-white tracking-wide"
                                            >
                                                {skills[currentStackIndex]
                                                    ?.name || "Loading..."}
                                            </h3>
                                        </div>
                                    {/key}
                                </div>

                                <!-- Right: Experience -->
                                <div class="text-right whitespace-nowrap">
                                    <div
                                        class="text-sm font-bold text-gray-400"
                                    >
                                        <Counter
                                            value={skills[currentStackIndex]
                                                ?.years || "Experience"}
                                        />
                                    </div>
                                </div>
                            </div>

                            {#key currentFocusIndex}
                                <div
                                    in:slideFade={{
                                        duration: 300,
                                        delay: 200,
                                        x: 10,
                                    }}
                                    out:slideFade={{ duration: 200, x: 5 }}
                                    class="absolute top-2 right-4 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[8px] text-emerald-500 font-bold uppercase tracking-widest"
                                >
                                    {focusAreas[currentFocusIndex]}
                                </div>
                            {/key}
                        </div>
                    </div>

                    <!-- Spacer -->
                    <div class="h-6"></div>

                    <!-- Action Buttons (Weighted Flex for long email) -->
                    <div class="flex gap-3">
                        <button
                            onclick={copyEmail}
                            class="flex-[2] flex items-center justify-center gap-3 py-3 rounded-xl bg-[#062016] border border-emerald-500/20 text-white font-bold hover:bg-[#082a1d] transition-all group/btn cursor-pointer whitespace-nowrap overflow-hidden"
                        >
                            {#if copied}
                                <div
                                    in:fly={{ y: 5, duration: 200 }}
                                    class="flex items-center gap-2"
                                >
                                    <Check size={16} class="text-green-400" />
                                    <span class="text-sm">Copied!</span>
                                </div>
                            {:else}
                                <div class="flex items-center gap-2 px-2">
                                    <Copy
                                        size={16}
                                        class="text-gray-400 group-hover/btn:text-white transition-colors shrink-0"
                                    />
                                    <span
                                        class="text-[11px] md:text-sm font-mono tracking-tight truncate"
                                        >{email}</span
                                    >
                                </div>
                            {/if}
                        </button>

                        <a
                            href={profile?.resume || "/resume.pdf"}
                            target="_blank"
                            class="flex-[1] flex items-center justify-center gap-2 py-3 rounded-xl bg-[#062016] border border-emerald-500/20 text-white font-bold hover:bg-[#082a1d] transition-colors group/cv"
                        >
                            <span class="text-sm">Resume</span>
                            <Download
                                size={16}
                                class="text-emerald-500/60 group-hover/cv:text-emerald-400 group-hover/cv:translate-y-0.5 transition-all"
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
                <!-- Massive Number Container (Centered & Full Height) -->
                <div
                    class="flex-1 flex items-center justify-center h-full relative pl-0 md:pl-0"
                >
                    <!-- Floating Hand Particles -->
                    <div
                        class="absolute inset-0 pointer-events-none overflow-hidden opacity-30 group-hover:opacity-100 transition-opacity duration-700"
                    >
                        {#each handParticles as p}
                            <div
                                class="absolute rounded-full bg-brand-accent animate-pulse"
                                style="
                                    left: {p.x}%; 
                                    top: {p.y}%; 
                                    width: {p.r}px; 
                                    height: {p.r}px; 
                                    opacity: {p.opacity};
                                    animation-delay: {p.delay}ms;
                                "
                            ></div>
                        {/each}
                    </div>

                    <!-- Wrapper for Dot Positioning -->
                    <div class="relative flex items-center justify-center">
                        <h2
                            class="text-[180px] leading-[0.65] font-black text-white tracking-tighter relative z-10 flex items-start select-none"
                        >
                            {displayExperience}<span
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
                        class="absolute top-10 left-0 md:left-6 bg-brand-charcoal hover:bg-white/10 border border-white/10 p-6 rounded-2xl shadow-2xl transform -rotate-12 transition-all hover:scale-105 hover:-rotate-6 hover:z-20 w-64 animate-float-slow pointer-events-auto group/card1"
                    >
                        <p
                            class="text-white text-lg font-medium leading-relaxed mb-4 min-h-[84px]"
                        >
                            "{displayQuote1}"
                            <span class="animate-pulse">|</span>
                        </p>
                        <p class="text-emerald-500 text-sm text-right">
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
                        class="absolute bottom-0 right-0 md:right-6 bg-brand-charcoal hover:bg-white/10 border border-white/10 p-6 rounded-2xl shadow-2xl transform rotate-6 transition-all hover:scale-105 hover:rotate-3 hover:z-20 w-64 animate-float-delayed pointer-events-auto group/card2"
                    >
                        <p
                            class="text-white text-lg font-medium leading-relaxed mb-4 min-h-[84px]"
                        >
                            "{displayQuote2}"
                            <span class="animate-pulse">|</span>
                        </p>
                        <p class="text-emerald-500 text-sm text-right">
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

            <a
                bind:this={cards[3]}
                use:reveal={{ delay: 250 }}
                href={profile?.github || "https://github.com/Moueen-Togarvi"}
                target="_blank"
                class="md:col-span-4 md:row-span-2 relative rounded-[32px] bg-brand-charcoal hover:bg-white/5 border border-white/5 p-8 flex flex-col md:flex-row justify-between overflow-hidden spotlight-card group cursor-pointer gap-6 transition-colors duration-300"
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
                            <span
                                class="text-sm font-bold text-white tracking-wide"
                                >Open Source</span
                            >
                        </div>
                        <!-- Below: Handle & Stats -->
                        <div class="flex items-center gap-2 mt-3">
                            <span
                                class="text-xs text-emerald-500 font-medium tracking-wide"
                                >@{profile?.github?.split("/").pop() ||
                                    "Moueen-Togarvi"}</span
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
                    <div
                        class="relative z-10 flex gap-1 items-start w-full h-full"
                    >
                        <!-- Day Labels (Aligned to Rows: Mon=Row 2, Wed=Row 4, Fri=Row 6) -->
                        <div class="flex flex-col gap-[3px] mt-[13px] mr-1">
                            <span
                                class="text-[9px] text-gray-600 h-[10px] leading-[10px] flex items-center"
                                >Mon</span
                            >
                            <span class="text-[9px] h-[10px]"></span>
                            <span
                                class="text-[9px] text-gray-600 h-[10px] leading-[10px] flex items-center"
                                >Wed</span
                            >
                            <span class="text-[9px] h-[10px]"></span>
                            <span
                                class="text-[9px] text-gray-600 h-[10px] leading-[10px] flex items-center"
                                >Fri</span
                            >
                        </div>

                        <!-- Grid of Contribution Squares -->
                        <div class="flex-1 flex gap-[3px] overflow-hidden">
                            {#each Array(53) as _, weekIndex}
                                <div class="flex flex-col gap-[3px]">
                                    {#each Array(7) as _, dayIndex}
                                        <div
                                            class="w-[10px] h-[10px] rounded-[2px] transition-all duration-500 hover:scale-125 hover:z-20"
                                            style={`background-color: ${
                                                Math.random() > 0.85
                                                    ? "#161b22" /* empty/dark */
                                                    : Math.random() > 0.6
                                                      ? "#0e4429" /* level 1 */
                                                      : Math.random() > 0.4
                                                        ? "#006d32" /* level 2 */
                                                        : Math.random() > 0.2
                                                          ? "#26a641" /* level 3 */
                                                          : "#39d353" /* level 4 */
                                            }`}
                                            title={`Contribution: ${Math.floor(Math.random() * 10)} commits`}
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
                    <div
                        class="flex-1 bg-brand-charcoal border border-white/10 rounded-2xl p-2 flex flex-col items-center justify-center gap-2 group/stat1 hover:bg-white/5 transition-colors"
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
                            ><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"
                            ></path><path
                                d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"
                            ></path></svg
                        >
                        <span class="text-3xl font-bold text-white">42</span>
                        <span
                            class="text-[10px] text-emerald-500 uppercase tracking-wider font-semibold"
                            >Repos</span
                        >
                    </div>

                    <div
                        class="flex-1 bg-brand-charcoal border border-white/10 rounded-2xl p-2 flex flex-col items-center justify-center gap-1 group/stat2 hover:bg-white/5 transition-colors"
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
                            <span class="text-xl font-bold text-white">128</span
                            >
                        </div>
                        <span
                            class="text-[10px] text-emerald-500 uppercase tracking-wider font-semibold"
                            >Merged</span
                        >
                    </div>
                </div>
            </a>
        </div>

        <!-- Section Separator with Continuous Light Animation -->
        <div class="relative h-[2px] w-full overflow-hidden my-24 group/sep">
            <div
                class="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent"
            ></div>
            <div
                class="absolute inset-0 bg-gradient-to-r from-transparent via-brand-accent/40 via-white/20 via-brand-accent/40 to-transparent animate-shimmer-fast opacity-50 group-hover/sep:opacity-100 transition-opacity duration-500"
            ></div>
        </div>

        <!-- NEW: Professional Experience Section -->
        <!-- NEW: Professional Experience Section -->
        <div class="mt-32">
            <h2
                class="text-3xl font-black text-white mb-12 flex items-center gap-4"
            >
                <Briefcase class="text-emerald-500" />
                Professional Experience
            </h2>
            <div class="space-y-6">
                {#each experienceLog as exp, i}
                    <div
                        use:reveal={{ delay: i * 100 }}
                        class="group relative p-8 rounded-[32px] bg-[#0a0a0a] hover:bg-[#111] border border-white/5 transition-all duration-300"
                    >
                        <div
                            class="relative z-10 flex flex-col md:flex-row md:items-start justify-between gap-6"
                        >
                            <div class="flex-1 space-y-2">
                                <div class="flex items-center gap-3">
                                    <h3
                                        class="text-xl font-bold text-white tracking-tight"
                                    >
                                        {exp.role}
                                    </h3>
                                    <span
                                        class="px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/10 text-[10px] text-emerald-500 font-bold uppercase tracking-widest"
                                        >{exp.period}</span
                                    >
                                </div>
                                <p class="text-base text-gray-400 font-medium">
                                    {exp.company}
                                </p>
                                <p
                                    class="text-sm text-gray-500 leading-relaxed max-w-2xl pt-2"
                                >
                                    {exp.description}
                                </p>
                            </div>

                            <!-- Right Side Tech Pills -->
                            <div
                                class="flex flex-wrap gap-2 md:justify-end content-start md:max-w-xs"
                            >
                                {#each exp.tech as tech}
                                    <span
                                        class="px-3 py-1.5 rounded-full bg-[#1a1a1a] border border-white/5 text-[10px] text-gray-400 font-medium hover:text-white hover:border-white/10 transition-colors"
                                        >{tech}</span
                                    >
                                {/each}
                            </div>
                        </div>
                    </div>
                {/each}
            </div>
        </div>

        <!-- Section Separator with Continuous Light Animation -->
        <div class="relative h-[2px] w-full overflow-hidden my-24 group/sep">
            <div
                class="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent"
            ></div>
            <div
                class="absolute inset-0 bg-gradient-to-r from-transparent via-brand-accent/40 via-white/20 via-brand-accent/40 to-transparent animate-shimmer-fast opacity-50 group-hover/sep:opacity-100 transition-opacity duration-500"
            ></div>
        </div>

        <!-- NEW: Tech Stack & Tools (Categorized) -->
        <div class="mt-32">
            <h2
                class="text-3xl font-black text-white mb-12 flex items-center gap-4"
            >
                <Zap class="text-brand-accent" />
                Tech Stack & Tools
            </h2>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                {#each categories as category, i}
                    <div
                        use:reveal={{ delay: i * 150 }}
                        class="p-8 rounded-[32px] bg-brand-charcoal border border-white/5 space-y-6"
                    >
                        <h3
                            class="text-xs font-black text-gray-500 uppercase tracking-[0.2em]"
                        >
                            {category}
                        </h3>
                        <div class="grid grid-cols-2 gap-4">
                            {#each getSkillsByCategory(category) as skill}
                                <div
                                    class="group flex flex-col items-center gap-3 p-4 rounded-2xl bg-white/2 hover:bg-white/5 border border-white/5 transition-all text-center"
                                >
                                    {#if skill.icon}
                                        <img
                                            src={skill.icon}
                                            alt={skill.name}
                                            class={`w-8 h-8 object-contain ${skill.invertIcon ? "invert brightness-0" : ""}`}
                                        />
                                    {/if}
                                    <span
                                        class="text-xs font-bold text-white tracking-wide"
                                        >{skill.name}</span
                                    >
                                </div>
                            {/each}
                        </div>
                    </div>
                {/each}
            </div>
        </div>

        <!-- Section Separator with Continuous Light Animation -->
        <div class="relative h-[2px] w-full overflow-hidden my-24 group/sep">
            <div
                class="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent"
            ></div>
            <div
                class="absolute inset-0 bg-gradient-to-r from-transparent via-brand-accent/40 via-white/20 via-brand-accent/40 to-transparent animate-shimmer-fast opacity-50 group-hover/sep:opacity-100 transition-opacity duration-500"
            ></div>
        </div>

        <!-- NEW: Latest Logs (Blog Preview) -->
        <div class="mt-32">
            <div class="flex items-center justify-between mb-12">
                <h2
                    class="text-3xl font-black text-white flex items-center gap-4"
                >
                    <Terminal class="text-brand-accent" />
                    Latest Logs
                </h2>
                <a
                    href="/blog"
                    class="text-xs font-bold text-gray-500 hover:text-white uppercase tracking-widest flex items-center gap-2 transition-colors"
                >
                    View All <ArrowUpRight size={14} />
                </a>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                {#if blogPosts.length > 0}
                    {#each blogPosts as post, i}
                        <a
                            href={`/blog/${post.slug}`}
                            use:reveal={{ delay: i * 100 }}
                            class="group p-8 rounded-[32px] bg-brand-charcoal hover:bg-white/5 border border-white/5 space-y-4 transition-all"
                        >
                            <span
                                class="px-2 py-0.5 rounded-full bg-brand-accent/10 border border-brand-accent/20 text-[9px] text-brand-accent font-black uppercase tracking-widest"
                            >
                                {post.category || "Engineering"}
                            </span>
                            <h3
                                class="text-xl font-bold text-white group-hover:text-brand-accent transition-colors leading-tight"
                            >
                                {post.title}
                            </h3>
                            <p
                                class="text-sm text-gray-500 line-clamp-2 leading-relaxed"
                            >
                                {post.excerpt}
                            </p>
                            <div class="pt-4 flex items-center justify-between">
                                <span
                                    class="text-[10px] text-gray-600 font-mono italic"
                                    >{post.date}</span
                                >
                                <ArrowUpRight
                                    size={16}
                                    class="text-gray-600 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                                />
                            </div>
                        </a>
                    {/each}
                {:else}
                    <div
                        class="col-span-3 p-12 rounded-[32px] bg-brand-charcoal border border-dashed border-white/10 text-center"
                    >
                        <p class="text-gray-500 font-italic">
                            No logs transmitted yet...
                        </p>
                    </div>
                {/if}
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
    @keyframes bounce-x {
        0%,
        100% {
            transform: translateX(0);
        }
        50% {
            transform: translateX(12px);
        }
    }
    .animate-bounce-x {
        animation: bounce-x 3s ease-in-out infinite;
    }
    @keyframes flag-wave {
        0%,
        100% {
            transform: skewY(0deg) rotate(0deg);
        }
        25% {
            transform: skewY(2deg) rotate(2deg);
        }
        75% {
            transform: skewY(-2deg) rotate(-1deg);
        }
    }
    .animate-flag-wave {
        animation: flag-wave 3s ease-in-out infinite;
    }
    /* Particle Assembly Effect */
    @keyframes particle-in {
        0% {
            opacity: 0;
            filter: blur(12px);
            transform: scale(1.5) translateY(10px);
        }
        100% {
            opacity: 1;
            filter: blur(0);
            transform: scale(1) translateY(0);
        }
    }

    @keyframes particle-out {
        0% {
            opacity: 1;
            filter: blur(0);
            transform: scale(1);
        }
        100% {
            opacity: 0;
            filter: blur(12px);
            transform: scale(0.8) translateY(-10px);
        }
    }

    /* Floating Animations */
    @keyframes float-slow {
        0%,
        100% {
            transform: rotate(-8deg) translateY(0);
        }
        50% {
            transform: rotate(-10deg) translateY(-10px);
        }
    }
    :global(.animate-float-slow) {
        animation: float-slow 6s ease-in-out infinite;
    }
</style>
