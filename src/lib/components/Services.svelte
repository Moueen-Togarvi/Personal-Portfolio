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
        ShoppingCart,
        User,
        Atom,
        Wind,
        Database,
        Flame,
    } from "lucide-svelte";
    import { reveal } from "$lib/actions/reveal";
    import Typewriter from "./Typewriter.svelte";

    let { services = [] } = $props();

    // Map Lucide icons - in a real CMS this might be a string from the DB
    const iconMap = {
        "Systems Architecture": Layers,
        "Full Stack Development": Monitor,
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
        { name: "Icons", icon: Feather },
    ];
</script>

<section id="services" class="py-24 px-4 max-w-7xl mx-auto">
    <!-- Header Section -->
    <div
        class="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8"
    >
        <div class="flex flex-col items-start gap-4">
            <div
                class="px-3 py-1 rounded-full border border-white/10 bg-white/5 text-[10px] font-bold uppercase tracking-wider text-gray-400 flex items-center gap-2"
            >
                <span class="w-1 h-1 rounded-full bg-emerald-500"></span>
                Design services
            </div>
            <h2
                class="text-6xl md:text-7xl font-bold tracking-tighter min-h-[1.2em] flex items-center"
            >
                <Typewriter
                    words={[
                        "Design Services",
                        "Creative Solutions",
                        "UI/UX Expertise",
                    ]}
                />
            </h2>
            <p class="text-gray-500 text-lg max-w-sm leading-snug">
                Explore a suite of design services to elevate your brand.
            </p>
        </div>
        <button
            class="px-8 py-4 bg-white text-black font-black rounded-full hover:bg-gray-200 transition-all shadow-xl shadow-white/5 whitespace-nowrap"
        >
            Contact Now
        </button>
    </div>

    <!-- Main Bento Grid -->
    <div class="grid grid-cols-1 md:grid-cols-12 gap-5 auto-rows-[410px]">
        {#each services as service, i}
            <div
                use:reveal={{ delay: i * 100 }}
                class={`${i === 0 ? "md:col-span-6 md:row-span-2" : i === 1 ? "md:col-span-6 md:row-span-1" : "md:col-span-4"} relative rounded-[32px] bg-brand-charcoal border border-white/5 p-8 flex flex-col group overflow-hidden spotlight-card`}
            >
                <div class="spotlight-overlay"></div>
                <div class="relative z-10 mb-8">
                    <div class="flex items-center gap-3 mb-4">
                        <svelte:component
                            this={iconMap[service.title] || Zap}
                            size={20}
                            class="text-white opacity-80"
                        />
                        <h3
                            class="text-2xl font-bold text-white tracking-tight"
                        >
                            {service.title}
                        </h3>
                    </div>
                    <p class="text-gray-400 text-sm leading-relaxed max-w-md">
                        {service.description}
                    </p>
                    {#if service.features?.length}
                        <ul class="mt-4 flex flex-wrap gap-2">
                            {#each service.features as feature}
                                <li
                                    class="text-[10px] uppercase tracking-widest text-emerald-500/80 border border-emerald-500/20 px-2 py-0.5 rounded-full bg-emerald-500/5"
                                >
                                    {feature}
                                </li>
                            {/each}
                        </ul>
                    {/if}
                </div>

                <!-- Expanded Preview Window -->
                <div
                    class="flex-grow relative rounded-[28px] border border-white/5 overflow-hidden bg-[#121212] mb-2"
                >
                    <div
                        class={`${i % 2 === 0 ? "animate-marquee-vertical" : "animate-marquee-vertical-reverse"} flex flex-col gap-0 h-[200%] w-full`}
                    >
                        <img
                            src={service.image}
                            alt={service.title}
                            class="w-full h-1/2 object-cover opacity-60"
                        />
                        <img
                            src={service.image}
                            alt={service.title}
                            class="w-full h-1/2 object-cover opacity-60"
                        />
                    </div>
                    <div
                        class="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#121212] via-[#121212]/70 to-transparent z-10"
                    ></div>
                </div>
            </div>
        {/each}

        <!-- 5. Stacks Card (Keep as static or move to CMS later) -->
        <div
            use:reveal={{ delay: 400 }}
            class="md:col-span-4 md:row-span-1 relative rounded-[32px] bg-brand-charcoal border border-white/5 p-8 flex flex-col group overflow-hidden spotlight-card"
        >
            <div class="spotlight-overlay"></div>
            <div class="relative z-10 mb-6 flex flex-col">
                <div class="flex items-center gap-3 mb-4">
                    <Layers size={20} class="text-white opacity-80" />
                    <h3 class="text-2xl font-bold text-white tracking-tight">
                        Stacks
                    </h3>
                </div>
                <div class="flex flex-wrap gap-5 mt-2">
                    <Atom
                        size={32}
                        class="text-blue-400 hover:scale-110 transition-transform"
                    />
                    <Wind
                        size={32}
                        class="text-sky-400 hover:scale-110 transition-transform"
                    />
                    <Database
                        size={32}
                        class="text-emerald-500 hover:scale-110 transition-transform"
                    />
                    <Flame
                        size={32}
                        class="text-orange-500 hover:scale-110 transition-transform"
                    />
                    <Code
                        size={32}
                        class="text-gray-400 hover:scale-110 transition-transform"
                    />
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
                        <svelte:component
                            this={service.icon}
                            size={16}
                            class="text-white opacity-100"
                        />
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
                        <svelte:component
                            this={service.icon}
                            size={16}
                            class="text-white opacity-100"
                        />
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
