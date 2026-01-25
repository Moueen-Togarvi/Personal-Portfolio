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
            class="rounded-3xl bg-brand-charcoal border border-white/5 p-6 flex flex-col items-center justify-center text-center group hover:border-brand-accent/30 transition-colors relative overflow-hidden"
        >
            <div
                class="absolute inset-0 bg-[url('https://api.mapbox.com/styles/v1/mapbox/dark-v10/static/0,0,2,0/300x300?access_token=YOUR_TOKEN')] opacity-20 bg-cover bg-center grayscale mix-blend-overlay"
            ></div>
            <div
                class="bg-[#0f172a] border border-white/5 w-14 h-14 rounded-2xl flex items-center justify-center mb-4 text-emerald-400 group-hover:scale-110 transition-transform shadow-lg z-10"
            >
                <MapPin size={24} class="text-emerald-400" />
            </div>
            <h3 class="text-xl font-semibold relative z-10">Cybercity</h3>
            <p class="text-gray-400 text-sm relative z-10">Remote Capable 🌏</p>
        </div>

        <!-- Experience Card (1x1) -->
        <div
            use:reveal={{ delay: 200 }}
            class="rounded-3xl bg-brand-charcoal border border-white/5 p-6 flex flex-col items-center justify-center text-center group hover:border-brand-accent/30 transition-colors"
        >
            <div
                class="bg-[#3b82f6]/10 border border-[#3b82f6]/20 w-14 h-14 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg relative"
            >
                <div
                    class="absolute inset-0 bg-blue-500 blur-xl opacity-20"
                ></div>
                <Briefcase size={24} class="text-brand-accent relative z-10" />
            </div>
            <h3
                class="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-500"
            >
                5+ Years
            </h3>
            <p class="text-gray-400 text-sm">Pro Development</p>
        </div>

        <!-- Tech Stack (2x1) -->
        <div
            use:reveal={{ delay: 100 }}
            class="md:col-span-2 rounded-3xl bg-brand-charcoal border border-white/5 p-8 flex flex-col justify-between relative overflow-hidden group hover:border-brand-accent/30 transition-colors"
        >
            <div
                class="absolute -right-8 -bottom-8 text-white/5 transform rotate-[-15deg]"
            >
                <Terminal size={140} />
            </div>
            <h3 class="text-xl font-semibold mb-6 flex items-center gap-2">
                <Zap class="text-yellow-400 fill-yellow-400" size={20} />
                <span
                    class="bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400"
                    >Engineering Stack</span
                >
            </h3>

            <!-- Mini App Icon Grid for Tech Stack -->
            <div class="flex flex-wrap gap-3 relative z-10">
                <!-- Svelte -->
                <div
                    class="w-10 h-10 rounded-xl bg-[#FF3E00] flex items-center justify-center shadow-lg border border-white/5 hover:-translate-y-1 transition-transform"
                >
                    <img
                        src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/svelte/svelte-plain.svg"
                        alt="Svelte"
                        class="w-6 h-6 invert brightness-0"
                    />
                </div>
                <!-- Django -->
                <div
                    class="w-10 h-10 rounded-xl bg-[#092e20] flex items-center justify-center shadow-lg border border-white/5 hover:-translate-y-1 transition-transform"
                >
                    <img
                        src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/django/django-plain.svg"
                        alt="Django"
                        class="w-6 h-6 invert brightness-0"
                    />
                </div>
                <!-- Tailwind -->
                <div
                    class="w-10 h-10 rounded-xl bg-[#0B1120] flex items-center justify-center shadow-lg border border-white/5 hover:-translate-y-1 transition-transform"
                >
                    <img
                        src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg"
                        alt="Tailwind"
                        class="w-6 h-6"
                    />
                </div>
                <!-- Python -->
                <div
                    class="w-10 h-10 rounded-xl bg-gradient-to-br from-[#3776AB] to-[#1e4a6e] flex items-center justify-center shadow-lg border border-white/5 hover:-translate-y-1 transition-transform"
                >
                    <img
                        src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-plain.svg"
                        alt="Python"
                        class="w-6 h-6 invert brightness-0"
                    />
                </div>
                <!-- Docker -->
                <div
                    class="w-10 h-10 rounded-xl bg-[#2496ED] flex items-center justify-center shadow-lg border border-white/5 hover:-translate-y-1 transition-transform"
                >
                    <img
                        src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-plain.svg"
                        alt="Docker"
                        class="w-6 h-6 invert brightness-0"
                    />
                </div>
                <!-- PostgreSQL -->
                <div
                    class="w-10 h-10 rounded-xl bg-[#336791] flex items-center justify-center shadow-lg border border-white/5 hover:-translate-y-1 transition-transform"
                >
                    <img
                        src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-plain.svg"
                        alt="PostgreSQL"
                        class="w-6 h-6 invert brightness-0"
                    />
                </div>
            </div>
        </div>

        <!-- Connect Card (1x1 or 2x1 if layout permits, keeping grid tight) -->
        <a
            use:reveal={{ delay: 200 }}
            href="mailto:email@example.com"
            class="rounded-3xl bg-gradient-to-br from-brand-accent to-blue-600 border border-brand-accent/20 p-6 flex flex-col items-center justify-center text-center hover:scale-[1.02] transition-all cursor-pointer shadow-xl shadow-brand-accent/20"
        >
            <Mail size={32} class="mb-2 text-white" />
            <span class="font-bold text-lg text-white">Let's Talk</span>
            <p class="text-blue-100 text-xs mt-1">Reply in 12h</p>
        </a>

        <!-- Stats/Other (1x1) -->
        <div
            use:reveal={{ delay: 300 }}
            class="rounded-3xl bg-brand-charcoal border border-white/5 p-6 flex flex-col items-center justify-center text-center group hover:border-brand-accent/30 transition-colors"
        >
            <div
                class="bg-[#181717] w-14 h-14 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg border border-white/5"
            >
                <!-- GitHub Icon -->
                <img
                    src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg"
                    class="w-8 h-8 invert"
                    alt="GitHub"
                />
            </div>
            <h3 class="text-xl font-semibold">Open Source</h3>
            <p class="text-gray-400 text-sm">Contributor</p>
        </div>
    </div>
</section>
