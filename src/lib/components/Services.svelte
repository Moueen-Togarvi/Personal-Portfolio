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
            class="group p-8 rounded-[32px] bg-brand-charcoal border border-white/5 hover:border-brand-accent/30 transition-all"
        >
            <div class="flex items-start gap-4 mb-6">
                <div
                    class="p-3 bg-brand-accent/10 rounded-xl text-brand-accent"
                >
                    <LayoutTemplate size={28} />
                </div>
                <div>
                    <h3 class="text-xl font-bold mb-2">Website Architecture</h3>
                    <p class="text-gray-400 text-sm leading-relaxed">
                        Designing breathtaking, user-centric websites that boost
                        engagement, conversions, and growth.
                    </p>
                </div>
            </div>
            <!-- Mockup Visual -->
            <div
                class="h-48 w-full bg-gradient-to-br from-gray-900 to-black rounded-2xl border border-white/5 overflow-hidden relative"
            >
                <div
                    class="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center opacity-40 group-hover:scale-105 transition-transform duration-700"
                ></div>
                <div
                    class="absolute bottom-4 left-4 right-4 bg-black/60 backdrop-blur-md p-3 rounded-xl border border-white/10"
                >
                    <div
                        class="w-full h-2 bg-white/20 rounded-full overflow-hidden"
                    >
                        <div class="w-2/3 h-full bg-brand-accent"></div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Optimization -->
        <div
            use:reveal={{ delay: 100 }}
            class="group p-8 rounded-[32px] bg-brand-charcoal border border-white/5 hover:border-brand-accent/30 transition-all"
        >
            <div class="flex items-start gap-4 mb-6">
                <div class="p-3 bg-purple-500/10 rounded-xl text-purple-400">
                    <Zap size={28} />
                </div>
                <div>
                    <h3 class="text-xl font-bold mb-2">
                        Performance Optimization
                    </h3>
                    <p class="text-gray-400 text-sm leading-relaxed">
                        Enhancing load times, SEO ranking, and core web vitals
                        for maximum speed.
                    </p>
                </div>
            </div>
            <!-- Mockup Visual -->
            <div
                class="h-48 w-full bg-gradient-to-br from-gray-900 to-black rounded-2xl border border-white/5 overflow-hidden relative flex items-center justify-center"
            >
                <div class="flex gap-4">
                    <div class="flex flex-col items-center gap-2">
                        <div
                            class="w-16 h-16 rounded-full border-4 border-green-500 flex items-center justify-center text-green-500 font-bold text-xl"
                        >
                            98
                        </div>
                        <span class="text-xs text-gray-500">Performance</span>
                    </div>
                    <div class="flex flex-col items-center gap-2">
                        <div
                            class="w-16 h-16 rounded-full border-4 border-green-500 flex items-center justify-center text-green-500 font-bold text-xl"
                        >
                            100
                        </div>
                        <span class="text-xs text-gray-500">SEO</span>
                    </div>
                </div>
            </div>
        </div>

        <!-- Custom Code -->
        <div
            use:reveal={{ delay: 200 }}
            class="group col-span-1 md:col-span-2 p-8 rounded-[32px] bg-brand-charcoal border border-white/5 hover:border-brand-accent/30 transition-all flex flex-col md:flex-row items-center gap-8"
        >
            <div class="flex-1">
                <div class="flex items-center gap-3 mb-4">
                    <div
                        class="p-3 bg-emerald-500/10 rounded-xl text-emerald-400"
                    >
                        <Code2 size={28} />
                    </div>
                    <h3 class="text-2xl font-bold">Full Stack Solutions</h3>
                </div>
                <p class="text-gray-400 leading-relaxed mb-6">
                    From database design to frontend interactivity. Building
                    complete, scalable web applications using SvelteKit, Django,
                    and modern cloud infrastructure.
                </p>
                <div class="flex flex-wrap gap-2">
                    <span class="px-3 py-1 bg-white/5 rounded-full text-xs"
                        >API Design</span
                    >
                    <span class="px-3 py-1 bg-white/5 rounded-full text-xs"
                        >Database Architecture</span
                    >
                    <span class="px-3 py-1 bg-white/5 rounded-full text-xs"
                        >Real-time Sockets</span
                    >
                </div>
            </div>
            <div
                class="flex-1 w-full h-48 bg-black/50 rounded-2xl border border-white/5 font-mono text-xs p-4 text-gray-400 overflow-hidden relative"
            >
                <div
                    class="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent to-brand-charcoal z-10"
                ></div>
                <pre>
class SystemArchitecture:
    def __init__(self):
        self.frontend = "SvelteKit"
        self.backend = "Django + Ninja"
        self.db = "PostgreSQL"
    
    def deploy(self):
        return "Seamless Scale"
            </pre>
            </div>
        </div>
    </div>
</section>
