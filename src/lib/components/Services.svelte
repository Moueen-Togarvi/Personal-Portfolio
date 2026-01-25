<script>
    import { PenTool, LayoutTemplate, Zap, Code2 } from "lucide-svelte";
    import { reveal } from "$lib/actions/reveal";
</script>

<section id="services" class="py-24 px-4 max-w-7xl mx-auto">
    <div
        class="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6"
    >
        <div>
            <div
                class="inline-block px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-sm mb-4 text-white"
            >
                Design Services
            </div>
            <h2 class="text-4xl font-bold">
                Design <span class="text-gray-500">Services</span>
            </h2>
            <p class="text-gray-400 mt-4 max-w-md">
                Explore a suite of engineering and design services to elevate
                your digital presence.
            </p>
        </div>
        <button
            class="px-6 py-3 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition-colors"
        >
            Contact Now
        </button>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
        <!-- Website Design -->
        <div
            use:reveal={{ delay: 0 }}
            class="group p-8 rounded-[32px] bg-brand-charcoal border border-white/5 hover:border-brand-accent/30 hover:bg-white/[0.02] transition-all relative overflow-hidden"
        >
            <div class="flex items-start gap-5 mb-8">
                <div
                    class="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-purple-500/20"
                >
                    <LayoutTemplate size={24} class="text-white" />
                </div>
                <div>
                    <h3 class="text-2xl font-bold mb-2">
                        Immersive Interfaces
                    </h3>
                    <p class="text-gray-400 text-sm leading-relaxed max-w-xs">
                        Crafting award-winning, fluid web experiences that merge
                        art with engineering.
                    </p>
                </div>
            </div>
            <!-- Animated Visual -->
            <div
                class="h-48 w-full bg-black/40 rounded-2xl border border-white/5 overflow-hidden relative group-hover:border-white/10 transition-colors"
            >
                <div
                    class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-20 bg-brand-accent/10 rounded-lg border border-brand-accent/20 flex flex-col gap-2 p-2 shadow-2xl skew-y-6 group-hover:skew-y-0 transition-transform duration-500"
                >
                    <div class="flex gap-1">
                        <div class="w-2 h-2 rounded-full bg-red-400"></div>
                        <div class="w-2 h-2 rounded-full bg-yellow-400"></div>
                        <div class="w-2 h-2 rounded-full bg-green-400"></div>
                    </div>
                    <div
                        class="w-full h-2 bg-brand-accent/30 rounded-full animate-pulse"
                    ></div>
                    <div
                        class="w-2/3 h-2 bg-brand-accent/20 rounded-full"
                    ></div>
                </div>
                <!-- Floating elements -->
                <div
                    class="absolute top-8 right-8 w-8 h-8 rounded-lg bg-purple-500/20 border border-purple-500/30 backdrop-blur-md animate-bounce delay-700"
                ></div>
                <div
                    class="absolute bottom-8 left-8 w-12 h-12 rounded-full bg-blue-500/10 border border-blue-500/20 backdrop-blur-md animate-pulse"
                ></div>
            </div>
        </div>

        <!-- Optimization -->
        <div
            use:reveal={{ delay: 100 }}
            class="group p-8 rounded-[32px] bg-brand-charcoal border border-white/5 hover:border-brand-accent/30 hover:bg-white/[0.02] transition-all"
        >
            <div class="flex items-start gap-5 mb-8">
                <div
                    class="w-14 h-14 rounded-2xl bg-[#092e20] flex items-center justify-center shadow-lg shadow-green-900/20"
                >
                    <Zap size={24} class="text-emerald-400 fill-emerald-400" />
                </div>
                <div>
                    <h3 class="text-2xl font-bold mb-2">High Performance</h3>
                    <p class="text-gray-400 text-sm leading-relaxed max-w-xs">
                        Zero-compromise speed. Optimizing Core Web Vitals for
                        instant interactivity.
                    </p>
                </div>
            </div>
            <!-- Animated Visual -->
            <div
                class="h-48 w-full bg-black/40 rounded-2xl border border-white/5 overflow-hidden relative flex items-center justify-center gap-6"
            >
                <div
                    class="relative group-hover:-translate-y-2 transition-transform duration-500"
                >
                    <!-- Ring -->
                    <svg class="w-24 h-24 transform -rotate-90">
                        <circle
                            cx="48"
                            cy="48"
                            r="40"
                            stroke="currentColor"
                            stroke-width="8"
                            fill="transparent"
                            class="text-gray-800"
                        />
                        <circle
                            cx="48"
                            cy="48"
                            r="40"
                            stroke="currentColor"
                            stroke-width="8"
                            fill="transparent"
                            class="text-emerald-500 drop-shadow-[0_0_10px_rgba(16,185,129,0.5)]"
                            stroke-dasharray="251.2"
                            stroke-dashoffset="10"
                            stroke-linecap="round"
                        />
                    </svg>
                    <div
                        class="absolute inset-0 flex items-center justify-center text-2xl font-bold text-white"
                    >
                        100
                    </div>
                    <div
                        class="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs text-emerald-400 font-mono tracking-widest"
                    >
                        PERF
                    </div>
                </div>
            </div>
        </div>

        <!-- Custom Code -->
        <div
            use:reveal={{ delay: 200 }}
            class="group col-span-1 md:col-span-2 p-8 rounded-[32px] bg-brand-charcoal border border-white/5 hover:border-brand-accent/30 hover:bg-white/[0.02] transition-all flex flex-col md:flex-row items-center gap-8"
        >
            <div class="flex-1">
                <div class="flex items-center gap-5 mb-6">
                    <div
                        class="w-14 h-14 rounded-2xl bg-[#0f172a] border border-white/10 flex items-center justify-center shadow-lg"
                    >
                        <Code2 size={24} class="text-blue-400" />
                    </div>
                    <h3 class="text-2xl font-bold">Full Stack Engineering</h3>
                </div>
                <p class="text-gray-400 leading-relaxed mb-6 max-w-lg">
                    Robust, scalable architecture from day one. I build secure
                    backends and reactive frontends that scale with your
                    business logic.
                </p>
                <div class="flex flex-wrap gap-2">
                    <span
                        class="px-4 py-1.5 bg-white/5 border border-white/5 rounded-full text-xs hover:bg-white/10 transition-colors"
                        >Systems Architecture</span
                    >
                    <span
                        class="px-4 py-1.5 bg-white/5 border border-white/5 rounded-full text-xs hover:bg-white/10 transition-colors"
                        >Database Design</span
                    >
                    <span
                        class="px-4 py-1.5 bg-white/5 border border-white/5 rounded-full text-xs hover:bg-white/10 transition-colors"
                        >API Development</span
                    >
                </div>
            </div>
            <div
                class="flex-1 w-full h-56 bg-[#0d0d0d] rounded-2xl border border-white/5 font-mono text-xs p-5 text-gray-400 overflow-hidden relative shadow-inner group-hover:border-brand-accent/20 transition-colors"
            >
                <!-- Glow -->
                <div
                    class="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 blur-3xl rounded-full"
                ></div>

                <div class="flex gap-1.5 mb-4 opacity-50">
                    <div class="w-3 h-3 rounded-full bg-red-500/50"></div>
                    <div class="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                    <div class="w-3 h-3 rounded-full bg-green-500/50"></div>
                </div>
                <pre class="relative z-10 text-sm"><code
                        class="language-python">
<span class="text-purple-400">class</span> <span class="text-yellow-200"
                            >System</span
                        >:
    <span class="text-blue-400">def</span> <span class="text-yellow-200"
                            >__init__</span
                        >(<span class="text-red-300">self</span>):
        <span class="text-red-300">self</span>.stack = <span
                            class="text-green-400">"SvelteKit + Django"</span
                        >
        <span class="text-red-300">self</span>.performance = <span
                            class="text-orange-400">100</span
                        >
    
    <span class="text-blue-400">def</span> <span class="text-yellow-200"
                            >scale</span
                        >(<span class="text-red-300">self</span>):
        <span class="text-purple-400">return</span> <span class="text-green-400"
                            >"Limitless 🚀"</span
                        >
</code></pre>
            </div>
        </div>
    </div>
</section>
