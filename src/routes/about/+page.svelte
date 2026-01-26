<script>
    import { Code, Zap, Users, Award, BookOpen, Coffee } from "lucide-svelte";
    import { reveal } from "$lib/actions/reveal";

    const skills = [
        {
            category: "Frontend",
            items: [
                "SvelteKit",
                "React",
                "Three.js",
                "TailwindCSS",
                "TypeScript",
            ],
        },
        {
            category: "Backend",
            items: ["Django", "Node.js", "PostgreSQL", "Redis", "Docker"],
        },
        {
            category: "Tools",
            items: ["Git", "Figma", "VS Code", "Vercel", "AWS"],
        },
    ];

    const experience = [
        {
            role: "Senior Full Stack Developer",
            company: "Tech Innovations Inc.",
            period: "2022 - Present",
            description:
                "Leading development of enterprise SaaS platforms using SvelteKit and Django.",
        },
        {
            role: "Frontend Developer",
            company: "Creative Digital Agency",
            period: "2020 - 2022",
            description:
                "Built interactive web experiences for Fortune 500 clients with focus on performance.",
        },
        {
            role: "Junior Developer",
            company: "Startup Labs",
            period: "2018 - 2020",
            description:
                "Developed MVPs and prototypes for early-stage startups in the fintech space.",
        },
    ];
</script>

<svelte:head>
    <title>About - Moueen Togarvi</title>
    <meta
        name="description"
        content="Learn more about Moueen Togarvi - Full Stack Developer"
    />
</svelte:head>

<div class="min-h-screen pt-32 pb-24 px-4">
    <div class="max-w-6xl mx-auto">
        <!-- Hero Section -->
        <div class="mb-20 text-center">
            <div
                class="inline-block px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-sm mb-6 text-brand-accent uppercase tracking-wider"
            >
                About Me
            </div>
            <h1
                class="text-5xl md:text-7xl font-bold mb-8 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/50"
            >
                Building the Future, <br />One Line at a Time
            </h1>
        </div>

        <!-- Bio Section -->
        <div class="grid md:grid-cols-2 gap-12 mb-24">
            <div class="space-y-6 text-lg text-gray-300 leading-relaxed">
                <p>
                    Hi, I'm <strong class="text-white">Moueen Togarvi</strong>,
                    a Full Stack Developer with a passion for creating
                    beautiful, performant web applications that solve real-world
                    problems.
                </p>
                <p>
                    With over <strong class="text-brand-accent"
                        >5 years of experience</strong
                    >, I specialize in building scalable systems using modern
                    technologies like SvelteKit, Django, and Three.js. I believe
                    in the intersection of engineering excellence and stunning
                    design.
                </p>
                <p>
                    When I'm not coding, you'll find me exploring new web
                    technologies, contributing to open source, or experimenting
                    with 3D graphics and interactive animations.
                </p>
            </div>

            <div class="grid grid-cols-2 gap-4">
                <div
                    class="p-6 rounded-2xl bg-brand-charcoal border border-white/5 text-center"
                >
                    <Code class="mx-auto mb-3 text-brand-accent" size={32} />
                    <div class="text-3xl font-bold mb-1">500K+</div>
                    <div class="text-sm text-gray-500">Lines of Code</div>
                </div>
                <div
                    class="p-6 rounded-2xl bg-brand-charcoal border border-white/5 text-center"
                >
                    <Zap class="mx-auto mb-3 text-yellow-400" size={32} />
                    <div class="text-3xl font-bold mb-1">50+</div>
                    <div class="text-sm text-gray-500">Projects Shipped</div>
                </div>
                <div
                    class="p-6 rounded-2xl bg-brand-charcoal border border-white/5 text-center"
                >
                    <Users class="mx-auto mb-3 text-purple-400" size={32} />
                    <div class="text-3xl font-bold mb-1">30+</div>
                    <div class="text-sm text-gray-500">Happy Clients</div>
                </div>
                <div
                    class="p-6 rounded-2xl bg-brand-charcoal border border-white/5 text-center"
                >
                    <Coffee class="mx-auto mb-3 text-orange-400" size={32} />
                    <div class="text-3xl font-bold mb-1">∞</div>
                    <div class="text-sm text-gray-500">Cups of Coffee</div>
                </div>
            </div>
        </div>

        <!-- Skills Section -->
        <div class="mb-24">
            <h2 class="text-3xl font-bold mb-8 flex items-center gap-3">
                <Award class="text-brand-accent" size={32} />
                Technical Skills
            </h2>
            <div class="grid md:grid-cols-3 gap-6">
                {#each skills as skillSet, i}
                    <div
                        use:reveal={{ delay: i * 100 }}
                        class="p-8 rounded-2xl bg-brand-charcoal border border-white/5"
                    >
                        <h3 class="text-xl font-bold mb-4 text-brand-accent">
                            {skillSet.category}
                        </h3>
                        <div class="space-y-2">
                            {#each skillSet.items as skill}
                                <div
                                    class="px-3 py-2 rounded-lg bg-black/40 text-sm border border-white/5"
                                >
                                    {skill}
                                </div>
                            {/each}
                        </div>
                    </div>
                {/each}
            </div>
        </div>

        <!-- Experience Timeline -->
        <div class="mb-24">
            <h2 class="text-3xl font-bold mb-8 flex items-center gap-3">
                <BookOpen class="text-brand-accent" size={32} />
                Experience
            </h2>
            <div class="space-y-6">
                {#each experience as job, i}
                    <div
                        use:reveal={{ delay: i * 100 }}
                        class="p-8 rounded-2xl bg-brand-charcoal border border-white/5 hover:border-brand-accent/30 transition-colors"
                    >
                        <div
                            class="flex flex-col md:flex-row md:items-center md:justify-between mb-4"
                        >
                            <div>
                                <h3 class="text-xl font-bold text-white">
                                    {job.role}
                                </h3>
                                <div class="text-brand-accent font-medium">
                                    {job.company}
                                </div>
                            </div>
                            <div class="text-sm text-gray-500 mt-2 md:mt-0">
                                {job.period}
                            </div>
                        </div>
                        <p class="text-gray-400 leading-relaxed">
                            {job.description}
                        </p>
                    </div>
                {/each}
            </div>
        </div>

        <!-- CTA -->
        <div class="text-center">
            <button
                on:click={() => {
                    const user = "contact";
                    const domain = "moueen.dev";
                    window.location.href = `mailto:${user}@${domain}`;
                }}
                class="inline-block px-8 py-4 bg-brand-accent text-white font-bold rounded-full hover:scale-105 transition-transform cursor-pointer"
            >
                Let's Work Together
            </button>
        </div>
    </div>
</div>
