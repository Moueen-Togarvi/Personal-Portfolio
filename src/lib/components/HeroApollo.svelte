<script>
    import { Briefcase, FileText, Mail, Circle } from "lucide-svelte";

    // Placeholder branding colors for icons to match the vibe
    const stack = [
        { name: "Framer", color: "bg-black text-white" }, // Placeholder
        { name: "React", color: "bg-blue-900 text-blue-400" },
        { name: "JS", color: "bg-yellow-900 text-yellow-400" },
        { name: "Svelte", color: "bg-orange-900 text-orange-400" },
        { name: "Tailwind", color: "bg-cyan-900 text-cyan-400" },
        { name: "Three", color: "bg-gray-800 text-white" },
    ];
</script>

<section
    class="relative min-h-screen flex flex-col items-center justify-center bg-brand-black overflow-hidden font-sans selection:bg-brand-accent/30"
>
    <!-- Background Stars/Noise (Subtle) -->
    <div
        class="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 hidden md:block"
    ></div>

    <!-- Top Left Info -->
    <div class="absolute top-8 left-8 md:top-12 md:left-12 z-20">
        <h1 class="text-white font-bold text-lg tracking-tight">
            Moueen Togarvi
        </h1>
        <p class="text-gray-500 text-sm tracking-wide">Software Developer</p>
    </div>

    <!-- Top Right Text Nav (Pill Style) -->
    <div
        class="absolute top-8 right-8 md:top-12 md:right-12 z-20 flex items-center gap-3"
    >
        <button
            class="px-5 py-2 rounded-full bg-white/5 border border-white/5 text-sm font-medium text-gray-300 hover:bg-white/10 hover:text-white transition-all"
        >
            Work
        </button>
        <button
            class="px-5 py-2 rounded-full bg-white/5 border border-white/5 text-sm font-medium text-gray-300 hover:bg-white/10 hover:text-white transition-all"
        >
            Resume
        </button>
        <button
            class="px-5 py-2 rounded-full bg-white/5 border border-white/5 text-sm font-medium text-gray-300 hover:bg-white/10 hover:text-white transition-all"
        >
            Contact
        </button>
    </div>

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
                <img
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=500&auto=format&fit=crop"
                    alt="Profile"
                    class="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700 grayscale"
                />
            </div>
            <!-- Inner Shadow/Glow -->
            <div
                class="absolute inset-0 rounded-full shadow-[inset_0_0_40px_rgba(0,0,0,0.8)]"
            ></div>
        </div>

        <!-- Tech Stack Row (Floating below avatar) -->
        <div
            class="flex items-center gap-2 mb-8 -mt-16 relative z-20 p-2 rounded-2xl bg-black/50 backdrop-blur-md border border-white/5"
        >
            {#each stack as tech}
                <div
                    class={`w-10 h-10 rounded-xl flex items-center justify-center text-[10px] font-bold border border-white/5 ${tech.color} hover:scale-110 transition-transform cursor-default`}
                    title={tech.name}
                >
                    {tech.name[0]}
                </div>
            {/each}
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

            <h2
                class="text-5xl md:text-7xl font-bold text-white tracking-tight mt-2"
            >
                <span class="text-gray-300">Mobile Apps</span> and
                <span class="font-serif italic text-white font-light">Web</span>
            </h2>

            <h2
                class="text-5xl md:text-7xl font-serif italic font-light text-white tracking-tight"
            >
                Experiences.
            </h2>
        </div>

        <!-- Open to Work Badge -->
        <div class="mt-12">
            <div
                class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/5 text-green-400 text-sm font-medium animate-pulse-slow"
            >
                <div
                    class="w-2 h-2 rounded-full bg-green-500 animate-pulse"
                ></div>
                Open to Work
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
</style>
