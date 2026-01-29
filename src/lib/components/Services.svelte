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
    let hoveredIndex = $state(null);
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
                class="px-3 py-1 rounded-full border border-emerald-500/20 bg-emerald-500/10 text-[10px] font-bold uppercase tracking-wider text-emerald-500 flex items-center gap-2"
            >
                <span class="relative flex h-2 w-2">
                    <span
                        class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"
                    ></span>
                    <span
                        class="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"
                    ></span>
                </span>
                Our Services
            </div>
            <h2
                class="text-5xl md:text-7xl font-black tracking-tighter min-h-[1.2em] flex items-center text-white"
            >
                <span
                    class="font-serif italic font-light tracking-tight bg-gradient-to-r from-white via-gray-400 to-white bg-clip-text text-transparent pb-4 inline-block"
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
                </span>
            </h2>
            <p
                class="text-gray-200 text-lg md:text-xl max-w-sm leading-relaxed"
            >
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
        onmouseleave={() => (hoveredIndex = null)}
    >
        {#each services as service, i}
            {@const isShort = i % 4 === 1 || i % 4 === 2}
            <!-- svelte-ignore a11y_no_static_element_interactions -->
            <div
                use:reveal={{ delay: i * 100 }}
                onmouseenter={() => (hoveredIndex = i)}
                class={`${
                    i % 4 === 0
                        ? "md:col-span-7 md:row-span-2"
                        : i % 4 === 1
                          ? "md:col-span-5 md:row-span-1"
                          : i % 4 === 2
                            ? "md:col-span-7 md:row-span-1"
                            : "md:col-span-5 md:row-span-2"
                } relative rounded-[32px] bg-brand-charcoal overflow-hidden group spotlight-card transition-all duration-700 ease-out border border-white/5
                ${
                    hoveredIndex !== null && hoveredIndex !== i
                        ? "opacity-30 scale-[0.98] blur-[2px] grayscale-[0.8]"
                        : "opacity-100 scale-100 hover:border-emerald-500/50 hover:shadow-2xl hover:shadow-emerald-900/20"
                }`}
            >
                <!-- Holographic Border Effect -->
                <div
                    class="absolute inset-0 opacity-100 transition-opacity duration-500 pointer-events-none z-0"
                >
                    <div
                        class="absolute inset-[-100%] bg-[conic-gradient(from_90deg_at_50%_50%,#00000000_50%,#34d399_100%)] animate-spin-slow"
                    ></div>
                </div>
                <!-- Inner Mask to create border width -->
                <div
                    class="absolute inset-[1px] rounded-[31px] bg-brand-charcoal z-0"
                ></div>

                <div class="spotlight-overlay z-10"></div>

                <div class="relative z-10 mb-4 p-6">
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
                        <ul class="mt-3 flex flex-wrap gap-1.5 overflow-hidden">
                            {#each service.features.slice(0, isShort ? 2 : 4) as feature, j}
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
                    class="flex-grow relative rounded-b-[24px] border-t border-white/5 overflow-hidden bg-black/40 mt-auto min-h-[140px] z-10 mx-[1px] mb-[1px]"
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
                    class="absolute bottom-8 left-8 w-10 h-10 rounded-full border border-white/10 bg-black/40 backdrop-blur-md flex items-center justify-center group-hover:bg-emerald-500 group-hover:text-black transition-all duration-300 z-20 shadow-xl"
                >
                    <ArrowUpRight size={18} />
                </div>
            </div>
        {/each}

        <!-- 5. Stacks Card (Full Width Footer) -->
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
                        class="group/pill px-6 py-3.5 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 text-xs font-bold flex items-center gap-3 hover:bg-white/10 hover:border-emerald-500/30 hover:scale-105 hover:shadow-[0_0_15px_rgba(16,185,129,0.2)] transition-all duration-300 cursor-default"
                    >
                        <div
                            class="text-gray-400 group-hover/pill:text-emerald-400 transition-colors"
                        >
                            {@render MarqueeIcon(service.icon)}
                        </div>
                        <span
                            class="text-gray-300 group-hover/pill:text-white transition-colors tracking-wide"
                            >{service.name}</span
                        >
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
                        class="group/pill px-6 py-3.5 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 text-xs font-bold flex items-center gap-3 hover:bg-white/10 hover:border-emerald-500/30 hover:scale-105 hover:shadow-[0_0_15px_rgba(16,185,129,0.2)] transition-all duration-300 cursor-default"
                    >
                        <div
                            class="text-gray-400 group-hover/pill:text-emerald-400 transition-colors"
                        >
                            {@render MarqueeIcon(service.icon)}
                        </div>
                        <span
                            class="text-gray-300 group-hover/pill:text-white transition-colors tracking-wide"
                            >{service.name}</span
                        >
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
