<script lang="ts">
    import { Star } from "lucide-svelte";
    import { reveal } from "$lib/actions/reveal";
    import Typewriter from "./Typewriter.svelte";

    const people = [
        {
            name: "Sarah Jenkins",
            role: "CTO @ TechFlow",
            text: "Moueen transformed our legacy dashboard into a high-performance Svelte app. The speed improvement was incredible.",
            image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop",
            rating: 5,
        },
        {
            name: "David Chen",
            role: "Founder @ StartupX",
            text: "A true full-stack engineer who understands both design and database architecture. Delivered ahead of schedule.",
            image: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=200&auto=format&fit=crop",
            rating: 5,
        },
        {
            name: "Elena Rodriguez",
            role: "Product Manager",
            text: "The attention to detail in the UI animations made our product feel incredibly premium. Highly recommended.",
            image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=200&auto=format&fit=crop",
            rating: 5,
        },
    ];
</script>

<section
    id="testimonials"
    class="py-24 px-4 max-w-7xl mx-auto relative overflow-hidden"
>
    <!-- Edge Masks for smooth emergence/vanishing -->
    <div
        class="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-brand-black to-transparent z-20 pointer-events-none"
    ></div>
    <div
        class="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-brand-black to-transparent z-20 pointer-events-none"
    ></div>

    <div class="text-center mb-10 relative z-30 py-10">
        <!-- Background shade for text legibility (Emerald Tinted) -->
        <div
            class="absolute inset-x-0 inset-y-0 bg-brand-accent/5 blur-[120px] -z-10 rounded-full scale-150"
        ></div>
        <div
            class="absolute inset-x-0 inset-y-0 bg-brand-black/95 blur-3xl -z-10 rounded-full scale-125"
        ></div>
        <div
            class="absolute inset-x-0 inset-y-0 bg-gradient-to-b from-brand-black via-brand-black/90 to-transparent -z-10 h-[220%] -translate-y-1/4"
        ></div>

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
            class="text-4xl md:text-6xl font-bold tracking-tight min-h-[1.2em] flex items-center justify-center"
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

    <!-- Diagonal Marquee Container -->
    <div class="relative h-[800px] mt-10 marquee-diagonal-container px-4 z-10">
        <div class="marquee-track flex flex-col gap-8">
            {#each [1, 2] as _}
                <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {#each people as person, i}
                        <div
                            class="testimonial-card group relative p-8 rounded-[32px] bg-[#181818] border border-white/5 transition-all duration-500 hover:border-brand-accent/30 hover:shadow-[0_20px_50px_rgba(0,255,136,0.1)] h-fit"
                        >
                            <!-- Star Rating -->
                            <div class="flex gap-1 mb-6">
                                {#each Array(person.rating) as _}
                                    <Star
                                        size={14}
                                        class="fill-brand-accent text-brand-accent"
                                    />
                                {/each}
                            </div>

                            <p
                                class="text-lg text-gray-300 mb-10 font-medium leading-relaxed italic"
                            >
                                "{person.text}"
                            </p>

                            <div
                                class="flex items-center gap-4 border-t border-white/5 pt-8"
                            >
                                <div
                                    class="w-12 h-12 rounded-2xl overflow-hidden border border-white/10 ring-2 ring-brand-accent/20"
                                >
                                    <img
                                        src={person.image}
                                        alt={person.name}
                                        class="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-500 scale-110 group-hover:scale-100"
                                    />
                                </div>
                                <div>
                                    <h4 class="font-bold text-white text-base">
                                        {person.name}
                                    </h4>
                                    <span
                                        class="text-[10px] text-brand-accent font-black uppercase tracking-widest"
                                    >
                                        {person.role}
                                    </span>
                                </div>
                            </div>
                        </div>
                    {/each}
                </div>
            {/each}
        </div>
    </div>
</section>

<style>
    .marquee-diagonal-container {
        perspective: 1000px;
    }

    .marquee-track {
        animation: diagonal-scroll 30s linear infinite;
        transform: rotate(-5deg) translateY(0) translateX(0);
        width: 120%;
        margin-left: -10%;
    }

    .marquee-track:hover {
        animation-play-state: paused;
    }

    @keyframes diagonal-scroll {
        0% {
            transform: rotate(-5deg) translateY(0) translateX(0);
        }
        100% {
            transform: rotate(-5deg) translateY(-50%) translateX(-20px);
        }
    }

    .testimonial-card {
        transition:
            transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1),
            border-color 0.5s ease;
    }

    .testimonial-card:hover {
        transform: scale(1.05) translateZ(20px) !important;
        z-index: 50;
    }

    /* Staggered offsets for individual cards to create "natural" look */
    .testimonial-card:nth-child(2) {
        margin-top: 40px;
    }
    .testimonial-card:nth-child(3) {
        margin-top: -20px;
    }
</style>
