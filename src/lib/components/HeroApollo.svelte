<script lang="ts">
    import { untrack } from "svelte";
    import { fade } from "svelte/transition";
    import { ArrowDown, Mail, Cpu, Globe } from "lucide-svelte";
    import { reveal } from "$lib/actions/reveal";

    let { profile = null, skills = [], heroPhrases = [] } = $props();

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
</script>

<section
    class="relative min-h-screen flex flex-col mt-32 items-center justify-center bg-brand-black overflow-hidden font-sans selection:bg-brand-accent/30"
>
    <!-- Floating Particles -->
    <div class="absolute inset-0 pointer-events-none z-0">
        {#each Array(5) as _, i}
            <div
                class="absolute w-1 h-1 bg-green-500/40 rounded-full animate-float"
                style="
                        top: {50 + Math.random() * 20 - 10}%; 
                        left: {50 + Math.random() * 20 - 10}%; 
                        animation-delay: {i * 1.5}s;
                        animation-duration: {3 + Math.random() * 2}s;
                    "
            ></div>
        {/each}
    </div>

    <!-- Avatar Circle -->
    <div class="relative z-10 flex flex-col items-center text-center mt-10">
        <div class="relative group">
            <!-- Breathing Glow (Pulse) -->
            <div
                class="absolute inset-0 rounded-full bg-brand-accent/20 blur-[60px] animate-pulse-slow"
            ></div>

            <!-- Orbiting Rings -->
            <div
                class="absolute -inset-8 border border-white/5 rounded-full animate-orbit-slow pointer-events-none"
            ></div>
            <div
                class="absolute -inset-16 border border-white/5 rounded-full animate-orbit-reverse-slower pointer-events-none"
            ></div>

            <!-- Avatar Circle -->
            <div
                class="relative w-48 h-48 md:w-64 md:h-64 mb-10 rounded-full bg-gradient-to-b from-brand-charcoal to-brand-black p-1 shadow-2xl shadow-brand-accent/10 group z-10"
            >
                <div
                    class="absolute inset-0 rounded-full bg-black/50 overflow-hidden"
                >
                    <img
                        src="/profile-bw.jpg"
                        alt={profile?.name || "Moueen Togarvi"}
                        class="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-700 grayscale"
                    />
                </div>
                <!-- Inner Shadow/Glow -->
                <div
                    class="absolute inset-0 rounded-full shadow-[inset_0_0_40px_rgba(0,0,0,0.8)]"
                ></div>
            </div>
        </div>

        <!-- Tech Stack Row (Floating below avatar) -->
        <div
            class="mb-8 -mt-16 mt-1/3 relative z-20 w-full max-w-lg overflow-hidden mask-gradient"
        >
            <!-- Scrolling Wrapper -->
            <div class="flex gap-4 w-max animate-marquee hover:pause">
                <!-- Duplicate list for seamless infinite scroll -->
                {#each [...displaySkills, ...displaySkills, ...displaySkills] as tech}
                    <div
                        class="w-12 h-12 flex-shrink-0 rounded-[14px] flex items-center justify-center bg-white/5 hover:scale-110 transition-transform cursor-default group/icon relative shadow-lg border border-white/10"
                    >
                        {#if tech.icon}
                            {#if tech.icon.startsWith("http")}
                                <img
                                    src={tech.icon}
                                    alt={tech.name}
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
        <div class="flex flex-col items-center gap-2 relative z-10">
            <h2
                class="text-4xl md:text-6xl font-medium text-white tracking-tight flex items-center gap-4"
            >
                Hi, I'm {profile?.name?.split(" ")[0] || "Moueen"}
                <span class="inline-block animate-wave text-4xl">👋</span>
                I develop
            </h2>

            <div
                class="h-20 md:h-32 flex items-center justify-center overflow-hidden w-full relative"
            >
                <h2
                    class="text-5xl md:text-7xl font-serif italic font-light tracking-tight mt-4 bg-gradient-to-r from-white via-gray-400 to-white bg-clip-text text-transparent pb-4 inline-block"
                >
                    {displayedText}<span class="animate-pulse text-brand-accent"
                        >|</span
                    >
                </h2>
            </div>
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
</style>
