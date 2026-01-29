<script lang="ts">
    import { Star } from "lucide-svelte";
    import Typewriter from "./Typewriter.svelte";
    import { reveal } from "$lib/actions/reveal";

    let { testimonials = [] } = $props();

    // Distribute testimonials into 3 columns for variety
    // Ensure we have enough data to look good. If low, duplicate.
    const safeTestimonials = testimonials.length ? testimonials : [];

    // Triple the data if < 6 items to ensure columns are full enough for loop
    const workingData =
        safeTestimonials.length < 6
            ? [...safeTestimonials, ...safeTestimonials, ...safeTestimonials]
            : safeTestimonials;

    const col1 = workingData.filter((_, i) => i % 3 === 0);
    // Reverse middle column for visual variety
    const col2 = workingData.filter((_, i) => i % 3 === 1).reverse();
    const col3 = workingData.filter((_, i) => i % 3 === 2);
</script>

<section
    id="testimonials"
    class="py-24 px-4 max-w-7xl mx-auto relative overflow-hidden"
>
    <!-- Header -->
    <div class="text-center mb-6 relative z-30" use:reveal={{ delay: 0 }}>
        <div
            class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-brand-accent/20 bg-brand-accent/5 text-sm mb-6 text-brand-accent uppercase tracking-widest font-bold"
        >
            <span class="relative flex h-2 w-2">
                <span
                    class="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-accent opacity-75"
                ></span>
                <span
                    class="relative inline-flex rounded-full h-2 w-2 bg-brand-accent"
                ></span>
            </span>
            Trusted Reviews
        </div>
        <h2
            class="text-4xl md:text-6xl font-bold tracking-tight min-h-[1.2em] flex items-center justify-center text-white"
        >
            <Typewriter
                words={[
                    "What People Say",
                    "Trusted Reviews",
                    "Client Feedback",
                ]}
            />
        </h2>
    </div>

    <!-- Infinite Wall Container -->
    <!-- Height decreased to 500px as requested -->
    <div class="relative h-[500px] mt-8 overflow-hidden">
        <!-- Gradient Masks for seamless fade -->
        <div
            class="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#0a0a0a] to-transparent z-10 pointer-events-none"
        ></div>
        <div
            class="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0a0a0a] to-transparent z-10 pointer-events-none"
        ></div>

        <!-- 3-Column Grid -->
        <div
            class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 h-full"
        >
            <!-- Column 1: Scroll UP -->
            <div
                class="marquee-column scroll-up flex flex-col gap-6 text-left group"
            >
                <!-- Quadruple loop to ensure infinite scroll seamlessness -->
                {#each [1, 2, 3, 4] as _}
                    {#each col1 as t}
                        <div
                            class="review-card p-6 rounded-2xl bg-white/5 backdrop-blur-md border border-white/5 hover:bg-white/10 hover:border-brand-accent/30 hover:shadow-[0_0_20px_rgba(16,185,129,0.1)] transition-all duration-300"
                        >
                            <!-- Stars -->
                            <div class="flex gap-1 mb-4">
                                {#each Array(t.rating) as _}
                                    <Star
                                        size={12}
                                        class="fill-brand-accent text-brand-accent"
                                    />
                                {/each}
                            </div>
                            <p
                                class="text-sm text-gray-300 mb-6 leading-relaxed"
                            >
                                "{t.text}"
                            </p>
                            <div class="flex items-center gap-3">
                                <img
                                    src={t.image}
                                    alt={t.name}
                                    class="w-8 h-8 rounded-full object-cover ring-1 ring-white/10"
                                    loading="lazy"
                                />
                                <div>
                                    <h4 class="font-bold text-white text-xs">
                                        {t.name}
                                    </h4>
                                    <span
                                        class="text-[9px] text-brand-accent font-bold uppercase tracking-wider"
                                        >{t.role}</span
                                    >
                                </div>
                            </div>
                        </div>
                    {/each}
                {/each}
            </div>

            <!-- Column 2: Scroll DOWN (Hidden on mobile for space) -->
            <div
                class="marquee-column scroll-down hidden md:flex flex-col gap-6 text-left group -mt-[20%]"
            >
                {#each [1, 2, 3, 4] as _}
                    {#each col2 as t}
                        <div
                            class="review-card p-6 rounded-2xl bg-white/5 backdrop-blur-md border border-white/5 hover:bg-white/10 hover:border-brand-accent/30 hover:shadow-[0_0_20px_rgba(16,185,129,0.1)] transition-all duration-300"
                        >
                            <!-- Stars -->
                            <div class="flex gap-1 mb-4">
                                {#each Array(t.rating) as _}
                                    <Star
                                        size={12}
                                        class="fill-brand-accent text-brand-accent"
                                    />
                                {/each}
                            </div>
                            <p
                                class="text-sm text-gray-300 mb-6 leading-relaxed"
                            >
                                "{t.text}"
                            </p>
                            <div class="flex items-center gap-3">
                                <img
                                    src={t.image}
                                    alt={t.name}
                                    class="w-8 h-8 rounded-full object-cover ring-1 ring-white/10"
                                    loading="lazy"
                                />
                                <div>
                                    <h4 class="font-bold text-white text-xs">
                                        {t.name}
                                    </h4>
                                    <span
                                        class="text-[9px] text-brand-accent font-bold uppercase tracking-wider"
                                        >{t.role}</span
                                    >
                                </div>
                            </div>
                        </div>
                    {/each}
                {/each}
            </div>

            <!-- Column 3: Scroll UP (Hidden on tablet, shown on desktop) -->
            <div
                class="marquee-column scroll-up hidden lg:flex flex-col gap-6 text-left group -mt-[10%]"
            >
                {#each [1, 2, 3, 4] as _}
                    {#each col3 as t}
                        <div
                            class="review-card p-6 rounded-2xl bg-white/5 backdrop-blur-md border border-white/5 hover:bg-white/10 hover:border-brand-accent/30 hover:shadow-[0_0_20px_rgba(16,185,129,0.1)] transition-all duration-300"
                        >
                            <!-- Stars -->
                            <div class="flex gap-1 mb-4">
                                {#each Array(t.rating) as _}
                                    <Star
                                        size={12}
                                        class="fill-brand-accent text-brand-accent"
                                    />
                                {/each}
                            </div>
                            <p
                                class="text-sm text-gray-300 mb-6 leading-relaxed"
                            >
                                "{t.text}"
                            </p>
                            <div class="flex items-center gap-3">
                                <img
                                    src={t.image}
                                    alt={t.name}
                                    class="w-8 h-8 rounded-full object-cover ring-1 ring-white/10"
                                    loading="lazy"
                                />
                                <div>
                                    <h4 class="font-bold text-white text-xs">
                                        {t.name}
                                    </h4>
                                    <span
                                        class="text-[9px] text-brand-accent font-bold uppercase tracking-wider"
                                        >{t.role}</span
                                    >
                                </div>
                            </div>
                        </div>
                    {/each}
                {/each}
            </div>
        </div>
    </div>
</section>

<style>
    .marquee-column {
        /* Ensure smooth animation */
        will-change: transform;
    }

    /* Hover on column pauses it */
    .marquee-column:hover {
        animation-play-state: paused;
    }

    .scroll-up {
        animation: scroll-up 60s linear infinite;
    }

    .scroll-down {
        animation: scroll-down 70s linear infinite;
    }

    @keyframes scroll-up {
        0% {
            transform: translateY(0);
        }
        100% {
            transform: translateY(-50%);
        }
    }

    @keyframes scroll-down {
        0% {
            transform: translateY(-50%);
        }
        100% {
            transform: translateY(0);
        }
    }
</style>
