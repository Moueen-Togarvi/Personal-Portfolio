<script>
    import ProjectCard from "$lib/components/ProjectCard.svelte";
    import LaserFlow from "$lib/components/LaserFlow.svelte";
    import Typewriter from "$lib/components/Typewriter.svelte";
    import { reveal } from "$lib/actions/reveal";

    const titles = [
        "Selected Work",
        "Featured Projects",
        "Digital Experiences",
    ];

    const projects = [
        {
            title: "Neon E-Commerce Platform",
            description:
                "A futuristic shopping experience with real-time inventory management, 3D product previews using Three.js, and seamless Stripe integration for payments.",
            tags: ["SvelteKit", "Three.js", "Stripe", "PostgreSQL"],
            demoUrl: "#",
            repoUrl: "#",
        },
        {
            title: "AI Analytics Dashboard",
            description:
                "Enterprise analytics platform visualizing large datasets with machine learning insights, real-time data processing, and interactive D3.js charts.",
            tags: ["Django", "Python", "D3.js", "TensorFlow"],
            demoUrl: "#",
            repoUrl: "#",
        },
        {
            title: "Social Connect Messenger",
            description:
                "Real-time messaging application with end-to-end encryption, WebSocket connections, and a premium glassmorphic UI design.",
            tags: ["Socket.io", "Node.js", "Tailwind", "Redis"],
            demoUrl: "#",
            repoUrl: "#",
        },
        {
            title: "Portfolio CMS",
            description:
                "Headless CMS built for creative professionals with drag-and-drop interface, custom field types, and API-first architecture.",
            tags: ["SvelteKit", "Django REST", "Docker"],
            demoUrl: "#",
            repoUrl: "#",
        },
        {
            title: "Fitness Tracker Pro",
            description:
                "Mobile-first fitness tracking app with workout planning, nutrition logging, and progress visualization with beautiful charts.",
            tags: ["Svelte", "Firebase", "Chart.js"],
            demoUrl: "#",
            repoUrl: "#",
        },
        {
            title: "Code Snippet Manager",
            description:
                "Developer tool for organizing and sharing code snippets with syntax highlighting, tagging system, and team collaboration features.",
            tags: ["SvelteKit", "MongoDB", "Prism.js"],
            demoUrl: "#",
            repoUrl: "#",
        },
    ];
</script>

<svelte:head>
    <title>Work - Moueen Togarvi</title>
    <meta
        name="description"
        content="Portfolio of projects by Moueen Togarvi - Full Stack Developer"
    />
</svelte:head>

<div class="min-h-screen pt-32 pb-24 px-4 relative overflow-hidden">
    <!-- Laser Flow Background for Header -->
    <div
        class="absolute inset-x-0 top-0 h-[600px] pointer-events-none z-0 opacity-60"
    >
        <LaserFlow color="#00ff88" speed={0.4} opacity={0.3} intensity={0.8} />
    </div>

    <div class="max-w-7xl mx-auto relative z-10">
        <!-- Header -->
        <div class="mb-16 text-center">
            <div
                class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-brand-accent/20 bg-brand-accent/5 text-sm mb-6 text-brand-accent uppercase tracking-wider relative overflow-hidden group"
            >
                <!-- Shimmer Effect -->
                <div
                    class="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-shimmer pointer-events-none"
                ></div>

                <!-- Pulsing Indicator -->
                <span class="relative flex h-2 w-2">
                    <span
                        class="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-accent opacity-75"
                    ></span>
                    <span
                        class="relative inline-flex rounded-full h-2 w-2 bg-brand-accent"
                    ></span>
                </span>

                Portfolio
            </div>
            <h1
                class="text-5xl md:text-7xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/50 h-[1.2em] flex items-center justify-center"
            >
                <Typewriter words={titles} />
            </h1>
            <p class="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
                A curated collection of projects that showcase my expertise in
                full-stack development, UI/UX design, and performance
                optimization.
            </p>
        </div>

        <!-- Projects Grid: Uniform 3-Column Layout -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {#each projects as project, i}
                <div use:reveal={{ delay: i * 120 }}>
                    <ProjectCard {...project} />
                </div>
            {/each}
        </div>

        <!-- CTA Section -->
        <div class="mt-24 text-center">
            <div
                class="inline-block p-12 rounded-3xl bg-gradient-to-br from-brand-accent/10 to-purple-500/10 border border-white/10"
            >
                <h2 class="text-3xl font-bold mb-4">Have a project in mind?</h2>
                <p class="text-gray-400 mb-8 max-w-md mx-auto">
                    Let's collaborate and build something amazing together.
                </p>
                <button
                    on:click={() => {
                        const user = "contact";
                        const domain = "moueen.dev";
                        window.location.href = `mailto:${user}@${domain}`;
                    }}
                    class="inline-block px-8 py-4 bg-white text-black font-bold rounded-full hover:scale-105 transition-transform cursor-pointer"
                >
                    Get in Touch
                </button>
            </div>
        </div>
    </div>
</div>

<style>
    :global(.animate-shimmer) {
        animation: shimmer 2.5s infinite;
    }

    @keyframes shimmer {
        100% {
            transform: translateX(100%);
        }
    }
</style>
