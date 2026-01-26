<script>
    import ProjectCard from "$lib/components/ProjectCard.svelte";
    import { reveal } from "$lib/actions/reveal";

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

<div class="min-h-screen pt-32 pb-24 px-4">
    <div class="max-w-7xl mx-auto">
        <!-- Header -->
        <div class="mb-16 text-center">
            <div
                class="inline-block px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-sm mb-6 text-brand-accent uppercase tracking-wider"
            >
                Portfolio
            </div>
            <h1
                class="text-5xl md:text-7xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/50"
            >
                Selected Work
            </h1>
            <p class="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
                A curated collection of projects that showcase my expertise in
                full-stack development, UI/UX design, and performance
                optimization.
            </p>
        </div>

        <!-- Projects Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {#each projects as project, i}
                <div use:reveal={{ delay: i * 100 }}>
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
