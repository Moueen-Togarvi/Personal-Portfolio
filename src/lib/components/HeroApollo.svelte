<script>
    import { onMount } from "svelte";
    import { fade } from "svelte/transition";
    import { Briefcase, FileText, Mail, Circle } from "lucide-svelte";

    // Top Left Info Rotation
    const roles = ["Software Developer", "AI Developer", "Django Developer"];
    let roleIndex = 0;

    // Main Headline Typewriter (Spelling Animation)
    const phrases = ["Web Experiences.", "Scalable Systems.", "Modern UI/UX."];
    let phraseIndex = 0;
    let displayedText = "";
    let isDeleting = false;

    onMount(() => {
        // Role Rotation Timer
        const roleInterval = setInterval(() => {
            roleIndex = (roleIndex + 1) % roles.length;
        }, 4500);

        let timer;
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

    // Tech Stack with real logos
    const stack = [
        {
            name: "Django",
            src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/django/django-plain.svg",
            bg: "bg-[#092e20]", // Dark Green
            iconClass: "invert brightness-0", // White Icon
        },
        {
            name: "Python",
            src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-plain.svg",
            bg: "bg-gradient-to-br from-[#3776AB] to-[#1e4a6e]", // Python Blue Gradient
            iconClass: "invert brightness-0", // White Icon
        },
        {
            name: "JavaScript",
            src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-plain.svg",
            bg: "bg-[#F7DF1E]", // JS Yellow
            iconClass: "brightness-0 opacity-80", // Black Icon
        },
        {
            name: "Svelte",
            src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/svelte/svelte-plain.svg",
            bg: "bg-[#FF3E00]", // Svelte Orange
            iconClass: "invert brightness-0", // White Icon
        },
        {
            name: "HTML5",
            src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-plain.svg",
            bg: "bg-[#E34F26]", // HTML Red
            iconClass: "invert brightness-0", // White Icon
        },
        {
            name: "Tailwind",
            src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg",
            bg: "bg-[#0B1120]", // Dark Navy
            iconClass: "", // Keep original colors (Teal/Blue) as it looks good on dark
        },
        {
            name: "Docker",
            src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-plain.svg",
            bg: "bg-[#2496ED]", // Docker Blue
            iconClass: "invert brightness-0", // White Icon
        },
    ];
</script>

<section
    class="relative min-h-screen flex flex-col items-center justify-center bg-brand-black overflow-hidden font-sans selection:bg-brand-accent/30"
>
    <!-- Background Stars/Noise (Subtle) -->
    <div
        class="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 hidden md:block"
    ></div>

    <!-- Center Content -->
    <div class="relative z-10 flex flex-col items-center text-center mt-10">
        <!-- Avatar Circle -->
        <div
            class="relative w-48 h-48 md:w-64 md:h-64 mb-10 rounded-full bg-gradient-to-b from-gray-800 to-black p-1 shadow-2xl shadow-brand-accent/10 group"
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
            class="mb-8 -mt-16 relative z-20 w-full max-w-lg overflow-hidden mask-gradient"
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
                Hi, I'm Moueen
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
