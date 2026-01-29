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
        Coffee,
        Bug,
    } from "lucide-svelte";
    import { onMount } from "svelte";
    import { reveal } from "$lib/actions/reveal";
    import { fly, fade } from "svelte/transition";
    import { quintOut } from "svelte/easing";
    import { scaleFade, slideFade, flip3D } from "$lib/utils/transitions";
    import Counter from "$lib/components/Counter.svelte";

    let {
        profile = null,
        projects = [],
        blogPosts = [],
        skills = [],
        testimonials = [],
        specialties = [],
    } = $props();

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
                      subtitle: "Designing digital ecosystems",
                  },
                  {
                      title: "Backend Specialist",
                      subtitle: "Optimizing for performance",
                  },
              ],
    );
    let currentRoleIndex = $state(0);
    let currentStackIndex = $state(0);

    /* Focus Areas Data */
    const focusAreas = ["Full Stack", "Systems", "Scalability", "Architecture"];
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

    // --- Stats Command Data ---
    let stats = $state({
        loc: 1450231,
        coffee: 4021,
        bugs: 99,
    });
    // Track update state for animations
    let statUpdates = $state({
        loc: false,
        coffee: false,
        bugs: false,
    });
    let currentStatIndex = $state(0);
    let batteryLevel = $state(85);

    // --- Live Commit Feed Data ---
    const commits = [
        "Updated Navbar.svelte",
        "Fixed API latency check",
        "Refactored Hero Component",
        "Optimized database queries",
        "Added dark mode support",
        "Merged pull request #42",
        "Updated dependencies",
        "Fixed mobile responsiveness",
        "Deploying to production...",
        "Running integration tests",
        "Patching security vulnerability",
        "Compiling assets...",
        "Garbage collection triggered",
        "Resolving merge conflicts",
        "Updating server config",
        "Fetching remote upstream",
    ];
    let activeCommitIndex = $state(0);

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

        // Stats Loop - Make it look alive
        const statsInterval = setInterval(() => {
            currentStatIndex = (currentStatIndex + 1) % 3;

            // LOC Update (Frequent)
            if (Math.random() > 0.3) {
                stats.loc += Math.floor(Math.random() * 12);
                statUpdates.loc = true;
                setTimeout(() => (statUpdates.loc = false), 300);
            }

            // Coffee Update (Occasional)
            if (Math.random() > 0.5) {
                stats.coffee += 1;
                statUpdates.coffee = true;
                setTimeout(() => (statUpdates.coffee = false), 500);
            }

            // Bugs Update (Rare & Fluctuation)
            if (Math.random() > 0.7) {
                stats.bugs = Math.max(
                    0,
                    stats.bugs + (Math.random() > 0.5 ? -1 : 1),
                );
                statUpdates.bugs = true;
                setTimeout(() => (statUpdates.bugs = false), 500);
            }
        }, 1500);

        // Commit Feed Loop - Faster updates
        const commitInterval = setInterval(() => {
            activeCommitIndex = (activeCommitIndex + 1) % commits.length;
        }, 2000);

        // Stack Loop
        const stackInterval = setInterval(() => {
            if (skills.length > 0) {
                currentStackIndex = (currentStackIndex + 1) % skills.length;
            } else {
                currentStackIndex = 0;
            }
        }, 2500);

        // Focus Loop
        const focusInterval = setInterval(() => {
            if (focusAreas.length > 0) {
                currentFocusIndex = (currentFocusIndex + 1) % focusAreas.length;
            }
        }, 2000);

        return () => {
            clearInterval(timeInterval);
            clearInterval(countInterval);
            clearInterval(roleInterval);
            clearInterval(stackInterval);
            clearInterval(focusInterval);
            clearInterval(statsInterval);
            clearInterval(commitInterval);
        };
    });
</script>

<section
    class="py-24 px-4 max-w-7xl mx-auto"
    onmousemove={handleMouseMove}
    aria-label="Bento Grid"
>
    <!-- About Header & Pill (New) -->
    <div class="flex flex-col items-start gap-4 mb-10 px-2 md:px-6" use:reveal>
        <!-- About Pill -->
        <div
            class="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md"
        >
            <span class="relative flex h-2 w-2">
                <span
                    class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"
                ></span>
                <span
                    class="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"
                ></span>
            </span>
            <span
                class="text-[10px] font-bold text-emerald-500 uppercase tracking-widest"
                >About</span
            >
        </div>

        <!-- Animated Header -->
        <h2
            class="text-3xl md:text-5xl font-black text-white tracking-tighter uppercase leading-tight"
        >
            Designing <span
                class="text-emerald-500/50 italic font-serif lowercase tracking-normal"
                >with</span
            ><br />
            <span
                class="bg-gradient-to-r from-white via-gray-400 to-gray-600 bg-clip-text text-transparent"
                >Purpose & Code.</span
            >
        </h2>
    </div>

    <!-- Spotlight Group -->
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
                class="relative z-10 w-full md:w-[40%] px-8 pt-8 pb-5 flex flex-col justify-end gap-4 border-b md:border-b-0 md:border-r border-white/5 bg-brand-charcoal"
            >
                <!-- Status & Identity Grouped at Bottom -->
                <div>
                    <!-- Status moved here to stack with name -->
                    <div class="flex items-center gap-2 mb-3">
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

                    <h1
                        class="text-5xl md:text-6xl font-black text-white leading-[0.9] tracking-tighter mb-4"
                    >
                        {profile?.name?.split(" ")[0] || "MOUEEN"}<br /><span
                            class="text-gray-500"
                            >{profile?.name?.split(" ")[1] || "TOGARVI"}</span
                        >
                    </h1>
                    <div
                        class="h-1 w-12 bg-white mb-2 top-10 animate-bounce-x"
                    ></div>

                    <!-- Animated Roles (Hide & Seek / Lazy Loop) -->
                    <div class="relative h-12 overflow-hidden top-3">
                        {#key currentRoleIndex}
                            <div
                                in:fly={{ y: 20, duration: 800, delay: 200 }}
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
                </div>
            </div>

            <!-- RIGHT SIDE: Details & Actions (60%) -->
            <div
                class="relative z-10 w-full md:w-[60%] p-6 md:p-8 flex flex-col bg-brand-black"
            >
                <!-- Info Pills (Reference Style - Minimalist - Charcoal) -->
                <div class="grid grid-cols-2 gap-3 mb-auto">
                    <!-- Location (Pakistan Radar) -->
                    <div
                        class="p-4 rounded-2xl bg-brand-charcoal border border-white/5 flex flex-col justify-between hover:bg-white/5 hover:border-white/10 transition-colors relative overflow-hidden group/map"
                    >
                        <span
                            class="text-[10px] text-gray-500 font-medium uppercase tracking-wider relative z-10"
                            >HQ / Based In</span
                        >
                        <div
                            class="flex items-center gap-2 text-sm text-white font-medium mt-2 relative z-10"
                        >
                            <div class="relative">
                                <MapPin
                                    size={14}
                                    class="text-white relative z-10"
                                />
                            </div>
                            {profile?.location || "Pakistan"}
                            <!-- Mini Flag -->
                            <img
                                src="https://flagcdn.com/pk.svg"
                                alt="Pakistan"
                                class="w-4 h-3 ml-1 rounded-sm shadow-sm"
                            />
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
                            <!-- Left: Stack Info -->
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
                                                    loading="lazy"
                                                    class={`w-6 h-6 object-contain ${skills[currentStackIndex].invertIcon ? "invert brightness-0" : ""}`}
                                                    alt={skills[
                                                        currentStackIndex
                                                    ].name}
                                                />
                                            {:else}
                                                <span class="text-2xl"
                                                    >{skills[currentStackIndex]
                                                        .icon}</span
                                                >
                                            {/if}
                                        {/if}
                                        <h3
                                            class="text-xl font-bold text-white tracking-wide"
                                        >
                                            {skills.length > 0
                                                ? skills[currentStackIndex]
                                                      ?.name || "Loading..."
                                                : "Full Stack"}
                                        </h3>
                                    </div>
                                {/key}
                            </div>

                            <!-- Right: Experience -->
                            <div class="text-right whitespace-nowrap">
                                <div class="text-sm font-bold text-gray-400">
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

        <!-- 3. Live Activity & Stats Command (Merged) -->
        <div
            bind:this={cards[2]}
            use:reveal={{ delay: 200 }}
            class="md:col-span-2 md:row-span-1 relative h-64 w-full bg-brand-charcoal rounded-3xl border border-white/10 p-0 flex flex-col overflow-hidden group spotlight-card"
        >
            <div class="spotlight-overlay"></div>

            <!-- Top Half: Live Feed -->
            <div
                class="flex-1 p-6 pb-2 overflow-hidden flex flex-col justify-center relative z-10"
            >
                <!-- Header -->
                <div class="flex items-center justify-between mb-4">
                    <div class="flex items-center gap-2 text-gray-400">
                        <Terminal size={14} class="text-emerald-500" />
                        <span
                            class="text-xs font-mono font-bold uppercase tracking-wider text-emerald-500"
                            >Live Activity</span
                        >
                    </div>
                    <div
                        class="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20"
                    >
                        <span class="relative flex h-1.5 w-1.5">
                            <span
                                class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"
                            ></span>
                            <span
                                class="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"
                            ></span>
                        </span>
                        <span
                            class="text-[9px] font-bold text-emerald-500 uppercase"
                            >Updating</span
                        >
                    </div>
                </div>

                <!-- Feed List -->
                <div class="space-y-3 flex-1">
                    {#each commits as commit, i}
                        <!-- Only show top 2 or 3 to fit -->
                        {#if i < 3}
                            <div
                                class="transition-all duration-500 flex items-center gap-3 {i ===
                                activeCommitIndex
                                    ? 'opacity-100 translate-x-0'
                                    : 'opacity-40 translate-x-0'}"
                            >
                                <span
                                    class="w-1.5 h-1.5 rounded-full shrink-0 {i ===
                                    activeCommitIndex
                                        ? 'bg-emerald-500 animate-pulse'
                                        : 'bg-gray-700'}"
                                ></span>
                                <span
                                    class="text-xs md:text-sm font-mono text-gray-300 truncate"
                                    >{commit}</span
                                >
                            </div>
                        {/if}
                    {/each}
                </div>
            </div>

            <!-- Bottom Half: System Status Footer (Unified Design) -->
            <div
                class="relative z-10 grid grid-cols-3 bg-black/40 backdrop-blur-md border-t border-white/5"
            >
                <!-- LOC -->
                <div
                    class="py-3 flex flex-col items-center justify-center border-r border-white/5 group/stat hover:bg-white/[0.02] transition-colors"
                >
                    <div
                        class="flex items-center gap-1.5 mb-0.5 transition-all duration-300 {statUpdates.loc
                            ? 'text-emerald-400 scale-110'
                            : 'text-gray-500 group-hover/stat:text-emerald-500'}"
                    >
                        <Code2
                            size={12}
                            class={statUpdates.loc ? "animate-pulse" : ""}
                        />
                        <span
                            class="text-[9px] font-bold uppercase tracking-wider"
                            >Code</span
                        >
                    </div>
                    <span
                        class="text-sm font-bold text-white font-mono tracking-tight transition-all duration-300 {statUpdates.loc
                            ? 'text-emerald-400'
                            : ''}">{(stats.loc / 1000).toFixed(1)}k</span
                    >
                </div>
                <!-- Tea -->
                <div
                    class="py-3 flex flex-col items-center justify-center border-r border-white/5 group/stat hover:bg-white/[0.02] transition-colors"
                >
                    <div
                        class="flex items-center gap-1.5 mb-0.5 transition-all duration-300 {statUpdates.coffee
                            ? 'text-amber-400 scale-110'
                            : 'text-gray-500 group-hover/stat:text-emerald-500'}"
                    >
                        <Coffee
                            size={12}
                            class={statUpdates.coffee ? "animate-bounce" : ""}
                        />
                        <span
                            class="text-[9px] font-bold uppercase tracking-wider"
                            >Tea</span
                        >
                    </div>
                    <span
                        class="text-sm font-bold text-white font-mono tracking-tight transition-all duration-300 {statUpdates.coffee
                            ? 'text-amber-400'
                            : ''}">{stats.coffee.toLocaleString()}</span
                    >
                </div>
                <!-- Bugs -->
                <div
                    class="py-3 flex flex-col items-center justify-center group/stat hover:bg-white/[0.02] transition-colors"
                >
                    <div
                        class="flex items-center gap-1.5 mb-0.5 transition-all duration-300 {statUpdates.bugs
                            ? 'text-red-400 scale-110'
                            : 'text-gray-500 group-hover/stat:text-emerald-500'}"
                    >
                        <Bug
                            size={12}
                            class={statUpdates.bugs ? "animate-pulse" : ""}
                        />
                        <span
                            class="text-[9px] font-bold uppercase tracking-wider"
                            >Bugs</span
                        >
                    </div>
                    <span
                        class="text-sm font-bold text-white font-mono tracking-tight transition-all duration-300 {statUpdates.bugs
                            ? 'text-red-400'
                            : ''}">∞</span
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
            class="md:col-span-4 md:row-span-1 relative h-64 rounded-[32px] bg-brand-charcoal hover:bg-white/5 border border-white/5 p-6 flex flex-col md:flex-row justify-between overflow-hidden spotlight-card group cursor-pointer gap-6 transition-colors duration-300"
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
                            loading="lazy"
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
                            class="text-xs text-emerald-500 font-medium tracking-wide"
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
                    <!-- Day Labels (Aligned to Rows: Mon=Row 2, Wed=Row 4, Fri=Row 6) -->
                    <!-- Row Height: 10px + 3px gap = 13px pitch -->
                    <div class="flex flex-col gap-[3px] mt-[13px] mr-1">
                        <!-- Row 0: empty -->
                        <!-- Row 1: Mon -->
                        <span
                            class="text-[9px] text-gray-600 h-[10px] leading-[10px] flex items-center"
                            >Mon</span
                        >
                        <!-- Row 2: empty -->
                        <span class="text-[9px] h-[10px]"></span>
                        <!-- Row 3: Wed -->
                        <span
                            class="text-[9px] text-gray-600 h-[10px] leading-[10px] flex items-center"
                            >Wed</span
                        >
                        <!-- Row 4: empty -->
                        <span class="text-[9px] h-[10px]"></span>
                        <!-- Row 5: Fri -->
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
                                    {@const intensity =
                                        Math.random() > 0.3
                                            ? Math.ceil(Math.random() * 4)
                                            : 0}
                                    <div
                                        class="w-[10px] h-[10px] rounded-[2px] transition-all duration-300 hover:scale-125 hover:z-10 relative group/cell"
                                        style="
                                            background-color: {intensity === 0
                                            ? 'rgba(255,255,255,0.05)'
                                            : `rgba(16, 185, 129, ${0.2 + intensity * 0.2})`};
                                        "
                                        title={`${intensity === 0 ? "No" : intensity * 3} contributions on ${["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][dayIndex]}`}
                                    >
                                        <!-- Tooltip (hidden by default, visible on hover) -->
                                        <div
                                            class="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 px-2 py-1 bg-black text-white text-[10px] whitespace-nowrap rounded pointer-events-none opacity-0 group-hover/cell:opacity-100 transition-opacity z-20 font-sans border border-white/10"
                                        >
                                            {intensity === 0
                                                ? "No"
                                                : intensity * 3} contributions
                                        </div>
                                    </div>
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
                        ><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path
                            d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"
                        ></path></svg
                    >
                    <span class="text-3xl font-bold text-white">42</span>
                    <span
                        class="text-[10px] text-emerald-500 uppercase tracking-wider font-semibold"
                        >Repos</span
                    >
                </div>

                <!-- 2. Merged Repos (Equal Height) -->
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
                        <span class="text-xl font-bold text-white">128</span>
                    </div>
                    <span
                        class="text-[10px] text-emerald-500 uppercase tracking-wider font-semibold"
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
    @keyframes bounce-x {
        0%,
        100% {
            transform: translateX(0);
        }
        50% {
            transform: translateX(240px);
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
    @keyframes hand-wave {
        0%,
        100% {
            transform: rotate(0deg);
        }
        25% {
            transform: rotate(15deg);
        }
        75% {
            transform: rotate(-10deg);
        }
    }

    /* Hand Wave Animation Removed */
</style>
