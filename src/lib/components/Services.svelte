<script lang="ts">
    import {
        Monitor,
        Feather,
        Palette,
        Zap,
        Layout,
        Code,
        Search,
        Layers,
        Image as ImageIcon,
        Video,
        PenTool,
        Smartphone,
        Atom,
        Wind,
        Database,
        Flame,
        ArrowUpRight,
        ShoppingBag as ShoppingCart,
    } from "lucide-svelte";
    import { reveal } from "$lib/actions/reveal";
    import Typewriter from "./Typewriter.svelte";

    let { services = [], skills = [], servicePhrases = [] } = $props();

    // Map Lucide icons - in a real CMS this might be a string from the DB
    const iconMap: Record<string, any> = {
        "Modern Web App": Monitor,
        "SaaS Application": Zap,
        "Premium Portfolio": Layout,
        "E-Commerce": ShoppingCart,
    };

    const footerServices = [
        { name: "Posters", icon: ImageIcon },
        { name: "Framer Migration", icon: Layers },
        { name: "Video & Motion Graphics", icon: Video },
        { name: "Copywriting", icon: PenTool },
        { name: "Posters", icon: ImageIcon },
        { name: "Social Media", icon: Smartphone },
        { name: "Landing Pages", icon: Layout },
        { name: "Optimization", icon: Zap },
        { name: "Custom Code", icon: Code },
        { name: "SEO", icon: Search },
    ];
</script>

<!-- Svelte 5 Snippets for dynamic icons -->
{#snippet DynamicIcon(
    title: string,
    size = 20,
    className = "text-white opacity-80",
)}
    {@const Icon = iconMap[title] || Zap}
    <Icon {size} class={className} />
{/snippet}

{#snippet MarqueeIcon(
    icon: any,
    size = 16,
    className = "text-white opacity-100",
)}
    {@const Icon = icon}
    <Icon {size} class={className} />
{/snippet}

<section id="services" class="py-12 px-4 max-w-7xl mx-auto">
    <!-- Header Section -->
    <div
        class="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-8"
    >
        <div class="flex flex-col items-start gap-4">
            <div
                class="px-3 py-1 rounded-full border border-white/10 bg-white/5 text-[10px] font-bold uppercase tracking-wider text-gray-400 flex items-center gap-2"
            >
                <span class="w-1 h-1 rounded-full bg-emerald-500"></span>
                Full Stack Developer
            </div>
            <h2
                class="text-6xl md:text-7xl font-bold tracking-tighter min-h-[1.2em] flex items-center"
            >
                <Typewriter
                    words={servicePhrases.length > 0
                        ? servicePhrases.map((p: any) => p.text)
                        : [
                              "Full Stack Development",
                              "Scalable Systems",
                              "Premium Web Apps",
                              "Systems Architecture",
                          ]}
                />
            </h2>
            <p class="text-gray-500 text-lg max-w-sm leading-snug">
                Architecting high-performance digital ecosystems from backend to
                UI.
            </p>
        </div>
        <button
            class="px-8 py-4 bg-white text-black font-black rounded-full hover:bg-gray-200 transition-all shadow-xl shadow-white/5 whitespace-nowrap"
        >
            Contact Now
        </button>
    </div>

    <!-- Main Bento Grid -->
    <div
        class="grid grid-cols-1 md:grid-cols-12 gap-3 auto-rows-[340px] grid-flow-dense"
    >
        {#each services as service, i}
            {@const isShort = i % 4 === 1 || i % 4 === 2}
            <div
                use:reveal={{ delay: i * 100 }}
                class={`${
                    i % 4 === 0
                        ? "md:col-span-7 md:row-span-2"
                        : i % 4 === 1
                          ? "md:col-span-5 md:row-span-1"
                          : i % 4 === 2
                            ? "md:col-span-7 md:row-span-1"
                            : "md:col-span-5 md:row-span-2"
                } relative rounded-[32px] bg-brand-charcoal border border-white/5 p-6 flex flex-col group overflow-hidden spotlight-card`}
            >
                <div class="spotlight-overlay"></div>
                <div class="relative z-10 mb-4">
                    <div class="flex items-center gap-3 mb-2">
                        {@render DynamicIcon(service.title)}
                        <h3 class="text-xl font-bold text-white tracking-tight">
                            {service.title}
                        </h3>
                    </div>
                    {#if !isShort}
                        <p
                            class="text-gray-400 text-xs leading-relaxed max-w-md line-clamp-2"
                        >
                            {service.description}
                        </p>
                    {/if}

                    {#if service.features?.length}
                        <ul class="mt-3 flex flex-wrap gap-1.5">
                            {#each service.features.slice(0, isShort ? 2 : 4) as feature}
                                <li
                                    class="text-[9px] uppercase tracking-widest text-emerald-500/80 border border-emerald-500/20 px-2 py-0.5 rounded-full bg-emerald-500/5"
                                >
                                    {feature}
                                </li>
                            {/each}
                        </ul>
                    {/if}
                </div>

                <!-- Expanded Preview Window -->
                <div
                    class="flex-grow relative rounded-[24px] border border-white/5 overflow-hidden bg-black/40 mt-auto min-h-[140px]"
                >
                    <div
                        class={`${i % 2 === 0 ? "animate-marquee-vertical" : "animate-marquee-vertical-reverse"} flex flex-col gap-0 h-[200%] w-full`}
                    >
                        <img
                            src={service.image}
                            alt={service.title}
                            class="w-full h-1/2 object-cover opacity-90 transition-opacity group-hover:opacity-100"
                        />
                        <img
                            src={service.image}
                            alt={service.title}
                            class="w-full h-1/2 object-cover opacity-90 transition-opacity group-hover:opacity-100"
                        />
                    </div>
                    <div
                        class="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-brand-charcoal/90 via-brand-charcoal/40 to-transparent z-10"
                    ></div>
                </div>

                <!-- Decorative Arrow (Matching User Photo) -->
                <div
                    class="absolute bottom-8 left-8 w-10 h-10 rounded-full border border-white/10 bg-black/40 backdrop-blur-md flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all z-20 shadow-xl"
                >
                    <ArrowUpRight size={18} />
                </div>
            </div>
        {/each}

        <!-- 5. Stacks Card (Full Width Footer) -->
        <div
            use:reveal={{ delay: 500 }}
            class="md:col-span-12 md:row-span-1 relative rounded-[32px] bg-brand-charcoal border border-white/5 p-8 flex flex-col md:flex-row items-center justify-between group overflow-hidden spotlight-card min-h-[180px]"
        >
            <div class="spotlight-overlay"></div>
            <div class="relative z-10 mb-6 flex flex-col">
                <div class="flex items-center gap-3 mb-4">
                    <Layers size={20} class="text-white opacity-80" />
                    <h3 class="text-2xl font-bold text-white tracking-tight">
                        Stacks
                    </h3>
                </div>
                <div class="flex flex-wrap gap-8 mt-4">
                    <div class="flex flex-col items-center gap-2 group/icon">
                        <Atom
                            size={40}
                            class="text-blue-400 group-hover/icon:scale-110 transition-transform"
                        />
                        <span
                            class="text-[10px] text-gray-500 uppercase tracking-widest font-bold"
                            >React</span
                        >
                    </div>
                    <div class="flex flex-col items-center gap-2 group/icon">
                        <Wind
                            size={40}
                            class="text-sky-400 group-hover/icon:scale-110 transition-transform"
                        />
                        <span
                            class="text-[10px] text-gray-500 uppercase tracking-widest font-bold"
                            >Tailwind</span
                        >
                    </div>
                    <div class="flex flex-col items-center gap-2 group/icon">
                        <Database
                            size={40}
                            class="text-emerald-500 group-hover/icon:scale-110 transition-transform"
                        />
                        <span
                            class="text-[10px] text-gray-500 uppercase tracking-widest font-bold"
                            >PostgreSQL</span
                        >
                    </div>
                    <div class="flex flex-col items-center gap-2 group/icon">
                        <Flame
                            size={40}
                            class="text-orange-500 group-hover/icon:scale-110 transition-transform"
                        />
                        <span
                            class="text-[10px] text-gray-500 uppercase tracking-widest font-bold"
                            >Firebase</span
                        >
                    </div>
                    <div class="flex flex-col items-center gap-2 group/icon">
                        <Code
                            size={40}
                            class="text-gray-400 group-hover/icon:scale-110 transition-transform"
                        />
                        <span
                            class="text-[10px] text-gray-500 uppercase tracking-widest font-bold"
                            >TypeScript</span
                        >
                    </div>
                </div>
            </div>

            <!-- Expanded side/bottom window -->
            <div
                class="absolute bottom-6 right-6 left-6 h-40 md:h-48 rounded-[24px] border border-white/5 overflow-hidden bg-[#121212]"
            >
                <div
                    class="animate-marquee-vertical-reverse flex flex-col gap-0 h-[200%] w-full"
                >
                    <img
                        src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800"
                        alt="Stack"
                        class="w-full h-1/2 object-cover opacity-25"
                    />
                    <img
                        src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800"
                        alt="Stack"
                        class="w-full h-1/2 object-cover opacity-25"
                    />
                </div>
            </div>
        </div>
    </div>

    <!-- Services Pills Footer (Two-Track Marquee) -->
    <div
        class="mt-20 flex flex-col gap-5 overflow-hidden py-4 -mx-4 px-4 relative"
    >
        <!-- Fade Masks for the edges -->
        <div
            class="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#181818] to-transparent z-10"
        ></div>
        <div
            class="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#181818] to-transparent z-10"
        ></div>

        <!-- Track 1: Left to Right -->
        <div class="flex overflow-hidden group">
            <div
                class="flex animate-marquee-horizontal-reverse gap-4 flex-nowrap whitespace-nowrap px-4 w-max"
            >
                {#each [...footerServices, ...footerServices] as service}
                    <div
                        class="px-6 py-3.5 rounded-full bg-[#1c1c1c] border border-white/10 text-xs text-white font-bold flex items-center gap-3 hover:bg-[#252525] transition-all cursor-default shadow-lg shadow-black/20"
                    >
                        {@render MarqueeIcon(service.icon)}
                        {service.name}
                    </div>
                {/each}
            </div>
        </div>

        <!-- Track 2: Right to Left -->
        <div class="flex overflow-hidden group">
            <div
                class="flex animate-marquee-horizontal gap-4 flex-nowrap whitespace-nowrap px-4 w-max"
            >
                {#each [...footerServices.reverse(), ...footerServices] as service}
                    <div
                        class="px-6 py-3.5 rounded-full bg-[#1c1c1c] border border-white/10 text-xs text-white font-bold flex items-center gap-3 hover:bg-[#252525] transition-all cursor-default shadow-lg shadow-black/20"
                    >
                        {@render MarqueeIcon(service.icon)}
                        {service.name}
                    </div>
                {/each}
            </div>
        </div>
    </div>
</section>

<style>
    @keyframes marquee-vertical {
        0% {
            transform: translateY(0);
        }
        100% {
            transform: translateY(-50%);
        }
    }
    @keyframes marquee-vertical-reverse {
        0% {
            transform: translateY(-50%);
        }
        100% {
            transform: translateY(0);
        }
    }
    @keyframes marquee-horizontal {
        0% {
            transform: translateX(0);
        }
        100% {
            transform: translateX(-50%);
        }
    }
    @keyframes marquee-horizontal-reverse {
        0% {
            transform: translateX(-50%);
        }
        100% {
            transform: translateX(0);
        }
    }
    .animate-marquee-vertical {
        animation: marquee-vertical 30s linear infinite;
    }
    .animate-marquee-vertical-reverse {
        animation: marquee-vertical-reverse 30s linear infinite;
    }
    .animate-marquee-horizontal {
        animation: marquee-horizontal 30s linear infinite;
    }
    .animate-marquee-horizontal-reverse {
        animation: marquee-horizontal-reverse 30s linear infinite;
    }
    .animate-marquee-vertical:hover,
    .animate-marquee-vertical-reverse:hover,
    .animate-marquee-horizontal:hover,
    .animate-marquee-horizontal-reverse:hover {
        animation-play-state: paused;
    }

    .spotlight-card {
        position: relative;
    }
    .spotlight-overlay {
        position: absolute;
        inset: -1px;
        background: radial-gradient(
            600px circle at var(--mouse-x, 0px) var(--mouse-y, 0px),
            rgba(16, 185, 129, 0.08),
            transparent 40%
        );
        opacity: 0;
        transition: opacity 0.5s;
        border-radius: inherit;
        pointer-events: none;
        z-index: 1;
    }
    .spotlight-card:hover .spotlight-overlay {
        opacity: 1;
    }
</style>
