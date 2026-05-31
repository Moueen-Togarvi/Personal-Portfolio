<script lang="ts">
    import { untrack } from "svelte";
    import { fade } from "svelte/transition";
    import { ArrowDown, Mail, Cpu, Globe } from "lucide-svelte";
    import { reveal } from "$lib/actions/reveal";
    import { uiState } from "$lib/state.svelte";

    let { profile = null, skills = [], heroPhrases = [] } = $props();

    // Source Peek Typewriter Logic
    const fullCode = `<script>
  let { profile = null } = $props();
  let sourcePeek = $state(false);
  
  // Kinetic Logic Initialization...
  // 3D Matrix Rendering Buffer...
<\/script>

<section class="max-w-7xl mx-auto px-6">
  <div class="grid grid-cols-12 gap-8">
    <div class="col-span-8">
      <h1 class="text-9xl font-black italic tracking-tighter">
        CODE IS <span class="emerald">ART</span>
      </h1>
    </div>
  </div>
</section>

/* CSS Post-Processing Layer */
.emerald { color: #10b981; filter: drop-shadow(0 0 10px #10b981); }`;

    let peekText = $state("");

    $effect(() => {
        if (uiState.sourcePeekActive) {
            peekText = "";
            let i = 0;
            const interval = setInterval(() => {
                peekText += fullCode.charAt(i);
                i++;
                if (i >= fullCode.length) clearInterval(interval);
            }, 5); // Fast typing speed
            return () => clearInterval(interval);
        } else {
            peekText = "";
        }
    });

    // Main Headline Typewriter (Spelling Animation)
    const phrases = $derived(
        heroPhrases.length > 0
            ? heroPhrases.map((p: any) => p.text)
            : [
                  "Scalable Systems.",
                  "SaaS Web App.",
                  "Full Stack Web.",
                  "Systems Architecture.",
              ],
    );

    let phraseIndex = $state(0);
    let displayedText = $state("");
    let isDeleting = $state(false);

    $effect(() => {
        if (phrases.length === 0) return;

        return untrack(() => {
            let timer: ReturnType<typeof setTimeout>;

            const typeWriter = () => {
                if (phraseIndex >= phrases.length) {
                    phraseIndex = 0;
                }

                const currentPhrase = phrases[phraseIndex];
                if (!currentPhrase) return;

                const typeSpeed = isDeleting ? 40 : 80;

                if (
                    !isDeleting &&
                    displayedText.length < currentPhrase.length
                ) {
                    displayedText = currentPhrase.substring(
                        0,
                        displayedText.length + 1,
                    );
                    timer = setTimeout(typeWriter, typeSpeed);
                } else if (isDeleting && displayedText.length > 0) {
                    displayedText = currentPhrase.substring(
                        0,
                        displayedText.length - 1,
                    );
                    timer = setTimeout(typeWriter, typeSpeed / 2);
                } else if (
                    !isDeleting &&
                    displayedText.length === currentPhrase.length
                ) {
                    isDeleting = true;
                    timer = setTimeout(typeWriter, 2000);
                } else if (isDeleting && displayedText.length === 0) {
                    isDeleting = false;
                    phraseIndex = (phraseIndex + 1) % phrases.length;
                    timer = setTimeout(typeWriter, 500);
                }
            };

            timer = setTimeout(typeWriter, 1500);

            return () => {
                clearTimeout(timer);
            };
        });
    });

    let displaySkills = $derived(skills.length > 0 ? skills : []);

    // Local Mouse Tracking for Parallax & Magnetic
    let mouseX = $state(0);
    let mouseY = $state(0);
    let heroRef: HTMLElement;

    function handleMouseMove(e: MouseEvent) {
        if (!heroRef) return;
        const rect = heroRef.getBoundingClientRect();
        mouseX = e.clientX - rect.left - rect.width / 2;
        mouseY = e.clientY - rect.top - rect.height / 2;
    }

    // Magnetic logic for name
    let magneticX = $state(0);
    let magneticY = $state(0);
    function handleNameMouseMove(e: MouseEvent) {
        const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const deltaX = e.clientX - centerX;
        const deltaY = e.clientY - centerY;
        magneticX = deltaX * 0.35;
        magneticY = deltaY * 0.35;
    }
    function handleNameMouseLeave() {
        magneticX = 0;
        magneticY = 0;
    }

    // Cursor reveal for the hero avatar only.
    let avatarRevealX = $state(50);
    let avatarRevealY = $state(50);
    let avatarRevealActive = $state(false);

    function handleAvatarPointerMove(e: PointerEvent) {
        const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
        avatarRevealX = Math.min(
            100,
            Math.max(0, ((e.clientX - rect.left) / rect.width) * 100),
        );
        avatarRevealY = Math.min(
            100,
            Math.max(0, ((e.clientY - rect.top) / rect.height) * 100),
        );
        avatarRevealActive = true;
    }

    function handleAvatarPointerLeave() {
        avatarRevealActive = false;
    }

    // Floating Particles for Avatar Bottom
    let avatarParticles = $state<
        { x: number; y: number; r: number; opacity: number; delay: number }[]
    >([]);
    function generateAvatarParticles() {
        const particles = [];
        for (let i = 0; i < 30; i++) {
            particles.push({
                x: (Math.random() - 0.5) * 100, // Percentage offset
                y: Math.random() * 40, // Only bottom half
                r: 1 + Math.random() * 2,
                opacity: 0.2 + Math.random() * 0.4,
                delay: Math.random() * 2000,
            });
        }
        avatarParticles = particles;
    }

    $effect(() => {
        generateAvatarParticles();
    });
</script>

<section
    bind:this={heroRef}
    onmousemove={handleMouseMove}
    aria-label="Hero Section"
    class="relative min-h-screen flex flex-col mt-32 items-center justify-center bg-brand-black overflow-hidden font-sans selection:bg-brand-accent/30"
>
    <!-- 4. Minimalist Meta-Framing -->
    <div class="absolute inset-0 pointer-events-none z-0 hidden lg:block">
        <div
            class="absolute left-8 top-1/2 -translate-y-1/2 rotate-180 [writing-mode:vertical-lr] text-[10px] font-mono text-emerald-300/20 tracking-[0.5em] uppercase"
        >
            &lt;moueen.dev /&gt;
        </div>
        <div
            class="absolute right-8 top-1/2 -translate-y-1/2 [writing-mode:vertical-lr] text-[10px] font-mono text-emerald-300/20 tracking-[0.5em] uppercase"
        >
            [SYS_ACTIVE: 2024]
        </div>
    </div>

    <!-- 8. Source Peek Overlay (The "Code" Background) with Typewriter Effect -->
    {#if uiState.sourcePeekActive}
        <div
            transition:fade={{ duration: 400 }}
            class="absolute inset-0 z-0 pointer-events-none overflow-hidden p-12 select-none opacity-40 bg-black/80 backdrop-blur-sm"
        >
            <!-- Typewriter Logic -->
            {#key uiState.sourcePeekActive}
                <div class="h-full w-full overflow-hidden">
                    <pre
                        class="text-[10px] md:text-sm font-mono text-emerald-500 leading-relaxed whitespace-pre-wrap">{peekText}<span
                            class="animate-pulse inline-block w-2 h-4 bg-emerald-500 ml-1 align-middle"
                        ></span></pre>
                </div>
            {/key}
        </div>
    {/if}

    <!-- Avatar Circle -->
    <div class="relative z-10 flex flex-col items-center text-center mt-10">
        <div class="relative group">
            <!-- Orbiting Rings -->
            <div
                class="absolute -inset-8 border border-white/5 rounded-full animate-orbit-slow pointer-events-none"
            ></div>
            <div
                class="absolute -inset-16 border border-white/5 rounded-full animate-orbit-reverse-slower pointer-events-none"
            ></div>

            <!-- Avatar Circle -->
            <div
                use:reveal={{
                    scale: 0.8,
                    blur: 10,
                    rotateX: 10,
                    duration: 1500,
                }}
                class="relative w-56 h-56 sm:w-72 sm:h-72 md:w-96 md:h-96 mb-10 rounded-full bg-gradient-to-b from-brand-charcoal to-brand-black p-1 shadow-2xl transition-all duration-700 group-hover:shadow-emerald-500/40 group z-10"
            >
                <!-- Particles (Bottom) -->
                <div
                    class="absolute inset-0 pointer-events-none overflow-hidden rounded-full z-20"
                >
                    {#each avatarParticles as p}
                        <div
                            class="absolute bg-emerald-400 rounded-full animate-pulse transition-all duration-700 group-hover:bg-emerald-300 group-hover:shadow-[0_0_10px_#10b981]"
                            style="
                                left: {50 + p.x}%; 
                                top: {60 + p.y}%; 
                                width: {p.r}px; 
                                height: {p.r}px; 
                                opacity: {p.opacity};
                                animation-delay: {p.delay}ms;
                            "
                        ></div>
                    {/each}
                </div>

                <div
                    class="avatar-reveal-frame absolute inset-0 rounded-full bg-black/50 overflow-hidden"
                    onpointerenter={handleAvatarPointerMove}
                    onpointermove={handleAvatarPointerMove}
                    onpointerleave={handleAvatarPointerLeave}
                    role="presentation"
                    style={`--avatar-reveal-x: ${avatarRevealX}%; --avatar-reveal-y: ${avatarRevealY}%; --avatar-reveal-opacity: ${avatarRevealActive ? 1 : 0};`}
                >
                    <img
                        src="/profile-bw.png"
                        alt={profile?.name || "Moueen Togarvi"}
                        loading="eager"
                        fetchpriority="high"
                        class="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-700 grayscale"
                    />
                    <img
                        src="/mm.png"
                        alt=""
                        aria-hidden="true"
                        loading="eager"
                        class="avatar-reveal-image absolute inset-0 w-full h-full object-cover"
                    />
                </div>

                <!-- Inner Shadow/Glow -->
                <div
                    class="absolute inset-0 rounded-full shadow-[inset_0_0_40px_rgba(0,0,0,0.8)] pointer-events-none"
                ></div>
            </div>
        </div>

        <!-- Tech Stack Row (Floating below avatar) -->
        <div
            use:reveal={{ y: 20, blur: 5, delay: 500 }}
            class="mb-8 -mt-16 mt-1/3 relative z-20 w-full max-w-[90vw] sm:max-w-lg overflow-hidden mask-gradient"
        >
            <!-- Scrolling Wrapper -->
            <div class="flex gap-4 w-max animate-marquee hover:pause">
                <!-- Duplicate list twice for infinite scroll (instead of thrice) -->
                {#each [...displaySkills, ...displaySkills] as tech}
                    <div
                        class="w-12 h-12 flex-shrink-0 rounded-[14px] flex items-center justify-center bg-white/5 hover:scale-110 transition-transform cursor-default group/icon relative shadow-lg border border-white/10"
                    >
                        {#if tech.icon}
                            {#if tech.icon.startsWith("http")}
                                <img
                                    src={tech.icon}
                                    alt={tech.name}
                                    loading="lazy"
                                    class={`w-7 h-7 object-contain transition-opacity ${tech.invertIcon ? "invert brightness-0" : ""}`}
                                />
                            {:else}
                                <span class="text-3xl">{tech.icon}</span>
                            {/if}
                        {/if}

                        <!-- Tooltip -->
                        <div
                            class="absolute -top-10 left-1/2 -translate-x-1/2 px-2 py-1 bg-black border border-white/20 rounded-md text-[10px] text-white opacity-0 group-hover/icon:opacity-100 transition-opacity whitespace-nowrap pointer-events-none"
                        >
                            {tech.name}
                        </div>
                    </div>
                {/each}
            </div>
        </div>

        <!-- Main Typography -->
        <div
            use:reveal={{ y: 30, blur: 10, delay: 800 }}
            class="flex flex-col items-center gap-2 relative z-10"
        >
            <h2
                class="text-2xl sm:text-4xl md:text-5xl font-medium tracking-tight flex flex-wrap justify-center items-center gap-2 md:gap-4"
            >
                <span class="text-white">Hi, I'm</span>
                <span
                    class="inline-block transition-transform duration-200 ease-out cursor-default text-emerald-400 font-title"
                    onmousemove={handleNameMouseMove}
                    onmouseleave={handleNameMouseLeave}
                    role="presentation"
                    style="transform: translate({magneticX}px, {magneticY}px);"
                >
                    {profile?.name?.split(" ")[0] || "Moueen"}
                </span>
                <span class="inline-block animate-wave text-3xl sm:text-4xl"
                    >👋</span
                >
                <span class="text-white">I develop</span>
            </h2>

            <div
                class="h-24 sm:h-20 md:h-32 flex items-center justify-center overflow-hidden w-full relative"
            >
                <h2
                    class="text-3xl sm:text-5xl md:text-7xl font-serif italic font-light tracking-tight mt-4 bg-gradient-to-r from-white via-gray-400 to-white bg-clip-text text-transparent pb-4 inline-block"
                >
                    {displayedText}<span class="animate-pulse text-brand-accent"
                        >|</span
                    >
                </h2>
            </div>

            <!-- Open to Work Badge (Glassy Neon Fusion) -->
            <div class="mt-12 relative group cursor-default z-10">
                <!-- Neon Glow Background/Ring Effect -->
                <div
                    class="absolute -inset-[1px] rounded-full bg-green-500/30 blur-md group-hover:bg-green-500/50 transition-all duration-500"
                ></div>

                <!-- Glassy Container -->
                <div
                    class="relative px-6 py-2.5 rounded-full bg-white/5 backdrop-blur-md border border-green-500/30 flex items-center gap-3 shadow-[0_0_15px_rgba(34,197,94,0.1)] group-hover:shadow-[0_0_25px_rgba(34,197,94,0.3)] transition-all duration-500"
                >
                    <div class="relative">
                        <div
                            class="w-2 h-2 rounded-full bg-green-400 shadow-[0_0_10px_#4ade80] animate-pulse"
                        ></div>
                    </div>
                    <span
                        class="text-sm font-medium text-green-100 tracking-wide drop-shadow-[0_0_5px_rgba(34,197,94,0.5)]"
                    >
                        Open to Work
                    </span>
                </div>
            </div>

            <!-- Scroll Indicator (Moved below badge) -->
            <div class="mt-8 animate-bounce z-10 flex flex-col items-center">
                <ArrowDown size={20} class="text-white/20" />
            </div>
        </div>
    </div>
</section>

<style>
    /* Custom Font Override for this section specifically if needed, using generic serif for now */
    .font-serif {
        font-family: "Playfair Display", serif; /* Fallback to standard serif if not loaded, but gives that classy look */
    }

    @keyframes wave {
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
    .animate-wave {
        animation: wave 2s infinite;
        transform-origin: 70% 70%;
    }

    @keyframes marquee {
        0% {
            transform: translateX(0);
        }
        100% {
            transform: translateX(-33.33%);
        } /* Move 1/3 since we tripled the list */
    }
    .animate-marquee {
        animation: marquee 20s linear infinite;
    }
    .hover\:pause:hover {
        animation-play-state: paused;
    }
    .mask-gradient {
        mask-image: linear-gradient(
            to right,
            transparent,
            black 20%,
            black 80%,
            transparent
        );
        -webkit-mask-image: linear-gradient(
            to right,
            transparent,
            black 10%,
            black 90%,
            transparent
        );
    }

    @keyframes gradient-text {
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
    .animate-gradient-text {
        animation: gradient-text 5s ease infinite;
    }

    @keyframes pulse-slow {
        0%,
        100% {
            transform: scale(1);
            opacity: 0.2;
        }
        50% {
            transform: scale(1.1);
            opacity: 0.3;
        }
    }
    .animate-pulse-slow {
        animation: pulse-slow 4s ease-in-out infinite;
    }

    @keyframes orbit {
        from {
            transform: rotate(0deg);
        }
        to {
            transform: rotate(360deg);
        }
    }
    .animate-orbit-slow {
        animation: orbit 20s linear infinite;
    }
    .animate-orbit-reverse-slower {
        animation: orbit 30s linear infinite reverse;
    }

    @keyframes sig-reveal {
        from {
            stroke-dashoffset: 350;
        }
        to {
            stroke-dashoffset: 0;
        }
    }
    .animate-signature {
        stroke-dasharray: 350;
        stroke-dashoffset: 350;
        animation: sig-reveal 3s ease-in-out forwards;
        animation-delay: 1s;
    }
    .animate-spin-slow {
        animation: spin 20s linear infinite;
    }

    .avatar-reveal-frame {
        --avatar-reveal-x: 50%;
        --avatar-reveal-y: 50%;
        --avatar-reveal-opacity: 0;
    }

    .avatar-reveal-image {
        opacity: var(--avatar-reveal-opacity);
        pointer-events: none;
        z-index: 1;
        transition: opacity 180ms ease-out;
        transform: translateY(-6%) scale(1.06);
        transform-origin: center center;
        object-position: center center;
        filter: saturate(1.12) contrast(1.08);
        mask-image: radial-gradient(
            circle at var(--avatar-reveal-x) var(--avatar-reveal-y),
            #000 0 18%,
            rgba(0, 0, 0, 0.85) 25%,
            rgba(0, 0, 0, 0.28) 33%,
            transparent 42%
        );
        -webkit-mask-image: radial-gradient(
            circle at var(--avatar-reveal-x) var(--avatar-reveal-y),
            #000 0 18%,
            rgba(0, 0, 0, 0.85) 25%,
            rgba(0, 0, 0, 0.28) 33%,
            transparent 42%
        );
    }

    @keyframes spin {
        from {
            transform: rotate(0deg);
        }
        to {
            transform: rotate(360deg);
        }
    }
</style>
