<script lang="ts">
    import {
        User,
        MapPin,
        Briefcase,
        Mail,
        Zap,
        Terminal,
        Cpu,
    } from "lucide-svelte";
    import { reveal } from "$lib/actions/reveal";
</script>

<section id="about" class="py-20 px-4 max-w-7xl mx-auto">
    <div
        class="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[200px]"
    >
        <!-- Large Bio Card (2x2) -->
        <div
            use:reveal={{ delay: 0 }}
            class="md:col-span-2 md:row-span-2 rounded-3xl bg-brand-charcoal border border-white/5 p-8 flex flex-col justify-between group hover:border-brand-accent/30 transition-colors relative overflow-hidden"
        >
            <div
                class="absolute top-0 right-0 w-64 h-64 bg-brand-accent/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"
            ></div>

            <div class="relative z-10">
                <div
                    class="bg-brand-accent/10 w-12 h-12 rounded-2xl flex items-center justify-center mb-6 text-brand-accent"
                >
                    <User size={24} />
                </div>
                <h2 class="text-3xl font-bold mb-4">About Me</h2>
                <p class="text-gray-400 text-lg leading-relaxed">
                    I'm a Full Stack Developer with a passion for building
                    scalable, high-performance web applications. I specialize in <strong
                        >SvelteKit</strong
                    >
                    and <strong>Django</strong>, bridging the gap between
                    rigorous backend logic and beautiful frontend interfaces.
                </p>
            </div>
            <div class="mt-6 flex flex-wrap gap-2 relative z-10">
                <span
                    class="px-3 py-1 rounded-full bg-white/5 text-sm border border-white/10"
                    >Full Stack</span
                >
                <span
                    class="px-3 py-1 rounded-full bg-white/5 text-sm border border-white/10"
                    >UI/UX</span
                >
                <span
                    class="px-3 py-1 rounded-full bg-white/5 text-sm border border-white/10"
                    >AI/ML Enthusiast</span
                >
            </div>
        </div>

        <!-- Location Card (1x1) -->
        <div
            use:reveal={{ delay: 100 }}
            class="rounded-3xl bg-brand-charcoal border border-white/5 p-6 flex flex-col items-center justify-center text-center group hover:border-brand-accent/30 transition-colors"
        >
            <div
                class="bg-emerald-500/10 w-12 h-12 rounded-full flex items-center justify-center mb-4 text-emerald-400 group-hover:scale-110 transition-transform"
            >
                <MapPin size={20} />
            </div>
            <h3 class="text-xl font-semibold">Location</h3>
            <p class="text-gray-400">Available Remote</p>
        </div>

        <!-- Experience Card (1x1) -->
        <div
            use:reveal={{ delay: 200 }}
            class="rounded-3xl bg-brand-charcoal border border-white/5 p-6 flex flex-col items-center justify-center text-center group hover:border-brand-accent/30 transition-colors"
        >
            <div
                class="bg-purple-500/10 w-12 h-12 rounded-full flex items-center justify-center mb-4 text-purple-400 group-hover:scale-110 transition-transform"
            >
                <Briefcase size={20} />
            </div>
            <h3 class="text-xl font-semibold">Experience</h3>
            <p class="text-gray-400">5+ Years</p>
        </div>

        <!-- Tech Stack (2x1) -->
        <div
            use:reveal={{ delay: 100 }}
            class="md:col-span-2 rounded-3xl bg-brand-charcoal border border-white/5 p-8 flex flex-col justify-center relative overflow-hidden group hover:border-brand-accent/30 transition-colors"
        >
            <div
                class="absolute -right-4 -bottom-4 text-white/5 transform rotate-[-15deg]"
            >
                <Terminal size={120} />
            </div>
            <h3 class="text-xl font-semibold mb-4 flex items-center gap-2">
                <Zap class="text-yellow-400" size={20} />
                Core Tech Stack
            </h3>
            <div class="flex flex-wrap gap-3">
                {#each ["SvelteKit", "Django", "Tailwind", "Three.js", "PostgreSQL", "Docker", "Python", "TypeScript"] as tech}
                    <span
                        class="px-4 py-1.5 rounded-lg bg-black/40 border border-white/10 text-sm hover:border-brand-accent/50 hover:text-brand-accent transition-colors cursor-default"
                    >
                        {tech}
                    </span>
                {/each}
            </div>
        </div>

        <!-- Connect Card (1x1 or 2x1 if layout permits, keeping grid tight) -->
        <a
            use:reveal={{ delay: 200 }}
            href="mailto:email@example.com"
            class="rounded-3xl bg-gradient-to-br from-brand-accent/20 to-brand-accent/5 border border-brand-accent/20 p-6 flex flex-col items-center justify-center text-center hover:bg-brand-accent/20 transition-all cursor-pointer"
        >
            <Mail size={32} class="mb-2 text-brand-accent" />
            <span class="font-bold text-lg text-white">Get in Touch</span>
        </a>

        <!-- Stats/Other (1x1) -->
        <div
            use:reveal={{ delay: 300 }}
            class="rounded-3xl bg-brand-charcoal border border-white/5 p-6 flex flex-col items-center justify-center text-center group hover:border-brand-accent/30 transition-colors"
        >
            <div
                class="bg-orange-500/10 w-12 h-12 rounded-full flex items-center justify-center mb-4 text-orange-400 group-hover:scale-110 transition-transform"
            >
                <Cpu size={20} />
            </div>
            <h3 class="text-xl font-semibold">Open Source</h3>
            <p class="text-gray-400">Contributor</p>
        </div>
    </div>
</section>
