<script lang="ts">
    import { onMount } from "svelte";
    import { fade } from "svelte/transition";
    import { Briefcase, FileText, Mail, Circle } from "lucide-svelte";

    let { profile = null } = $props();

    // Main Headline Typewriter (Spelling Animation)
    const phrases = [
        "Web Experiences.",
        "Scalable Systems.",
        "Modern UI/UX.",
        "Digital Ecosystems.",
    ];
    let phraseIndex = 0;
    let displayedText = "";
    let isDeleting = false;

    onMount(() => {
        let timer: number;
        const typeWriter = () => {
            const currentPhrase = phrases[phraseIndex];
            const typeSpeed = isDeleting ? 40 : 80;

            if (!isDeleting && displayedText.length < currentPhrase.length) {
                // Typing
                displayedText = currentPhrase.substring(
                    0,
                    displayedText.length + 1,
                );
                timer = setTimeout(typeWriter, typeSpeed);
            } else if (isDeleting && displayedText.length > 0) {
                // Deleting
                displayedText = currentPhrase.substring(
                    0,
                    displayedText.length - 1,
                );
                timer = setTimeout(typeWriter, typeSpeed / 2);
            } else if (
                !isDeleting &&
                displayedText.length === currentPhrase.length
            ) {
                // Finished Typing -> Wait
                isDeleting = true;
                timer = setTimeout(typeWriter, 2000);
            } else if (isDeleting && displayedText.length === 0) {
                // Finished Deleting -> Next Phrase
                isDeleting = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
                timer = setTimeout(typeWriter, 500);
            }
        };
        typeWriter();
        return () => {
            clearTimeout(timer);
        };
    });

    // Tech Stack with real logos (Fallback/Default)
    const stack = [
        {
            name: "PostgreSQL",
            src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg",
            bg: "bg-[#336791]/10",
            iconClass: "",
        },
        {
            name: "Prisma",
            src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/prisma/prisma-original.svg",
            bg: "bg-white/5",
            iconClass: "invert brightness-0",
        },
        {
            name: "SvelteKit",
            src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/svelte/svelte-original.svg",
            bg: "bg-[#FF3E00]/10",
            iconClass: "",
        },
        {
            name: "TypeScript",
            src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-plain.svg",
            bg: "bg-[#3178C6]/10",
            iconClass: "",
        },
        {
            name: "Node.js",
            src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg",
            bg: "bg-[#339933]/10",
            iconClass: "",
        },
        {
            name: "Tailwind",
            src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg",
            bg: "bg-[#0B1120]",
            iconClass: "",
        },
        {
            name: "Docker",
            src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-plain.svg",
            bg: "bg-[#2496ED]/10",
            iconClass: "",
        },
    ];
</script>

<section
    class="relative min-h-screen flex flex-col mt-32 items-center justify-center bg-brand-black overflow-hidden font-sans selection:bg-brand-accent/30"
>
    <!-- Center Content -->
    <div class="relative z-10 flex flex-col items-center text-center mt-10">
        <!-- Avatar Circle -->
        <div
            class="relative w-48 h-48 md:w-64 md:h-64 mb-10 rounded-full bg-gradient-to-b from-brand-charcoal to-brand-black p-1 shadow-2xl shadow-brand-accent/10 group"
        >
            <div
                class="absolute inset-0 rounded-full bg-black/50 overflow-hidden"
            >
                <!-- Using a placeholder that looks like the reference (dark, silhouette-ish) -->
                <!-- User uploaded profile picture -->
                <img
                    src="/profile-bw.jpg"
                    alt="Moueen Togarvi"
                    class="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-700 grayscale"
                />
            </div>
            <!-- Inner Shadow/Glow -->
            <div
                class="absolute inset-0 rounded-full shadow-[inset_0_0_40px_rgba(0,0,0,0.8)]"
            ></div>
        </div>

        <!-- Tech Stack Row (Floating below avatar) -->
        <div
            class="mb-8 -mt-16 mt-1/3 relative z-20 w-full max-w-lg overflow-hidden mask-gradient"
        >
            <!-- Scrolling Wrapper -->
            <div class="flex gap-4 w-max animate-marquee hover:pause">
                <!-- Duplicate list for seamless infinite scroll -->
                {#each [...stack, ...stack, ...stack] as tech}
                    <div
                        class={`w-12 h-12 flex-shrink-0 rounded-[14px] flex items-center justify-center ${tech.bg} hover:scale-110 transition-transform cursor-default group/icon relative shadow-lg`}
                    >
                        <img
                            src={tech.src}
                            alt={tech.name}
                            class={`w-7 h-7 object-contain transition-opacity ${tech.iconClass || ""}`}
                        />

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
        <div class="flex flex-col items-center gap-2">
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
                    class="text-6xl md:text-8xl font-serif italic font-light tracking-tight mt-4 bg-gradient-to-r from-white via-gray-400 to-white bg-[length:200%_auto] bg-clip-text text-transparent pb-4 absolute"
                >
                    {displayedText}<span class="animate-pulse text-brand-accent"
                        >|</span
                    >
                </h2>
            </div>
        </div>

        <!-- Open to Work Badge -->
        <!-- Open to Work Badge (Glassy Neon Fusion) -->
        <div class="mt-12 relative group cursor-default">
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
</style>
