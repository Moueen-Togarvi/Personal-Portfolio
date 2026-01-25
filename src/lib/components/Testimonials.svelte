<script>
    // Adapted "Get to Know Us" to "What People Say"
    const people = [
        {
            name: "Sarah Jenkins",
            role: "CTO @ TechFlow",
            text: "Moueen transformed our legacy dashboard into a high-performance Svelte app. The speed improvement was incredible.",
            image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop",
        },
        {
            name: "David Chen",
            role: "Founder @ StartupX",
            text: "A true full-stack engineer who understands both design and database architecture. Delivered ahead of schedule.",
            image: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=200&auto=format&fit=crop",
        },
        {
            name: "Elena Rodriguez",
            role: "Product Manager",
            text: "The attention to detail in the UI animations made our product feel incredibly premium. Highly recommended.",
            image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=200&auto=format&fit=crop",
        },
    ];
</script>

<section class="py-24 px-4 max-w-7xl mx-auto">
    <div class="text-center mb-16">
        <div
            class="inline-block px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-sm mb-6 text-gray-400"
        >
            Collaborations
        </div>
        <h2 class="text-4xl md:text-5xl font-bold">
            Trusted by <span class="italic font-serif text-brand-accent"
                >Innovators</span
            >
        </h2>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        {#each people as person}
            <div
                class="group relative rounded-2xl bg-brand-charcoal border border-white/5 p-1 overflow-hidden hover:border-white/20 transition-all"
            >
                <div
                    class="bg-black/40 rounded-xl p-6 h-full flex flex-col justify-between"
                >
                    <p
                        class="text-lg text-gray-300 mb-6 font-light leading-relaxed"
                    >
                        "{person.text}"
                    </p>

                    <div class="flex items-center gap-4">
                        <div
                            class="w-12 h-12 rounded-lg overflow-hidden relative"
                        >
                            <img
                                src={person.image}
                                alt={person.name}
                                class="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all"
                            />
                            <div
                                class="absolute inset-0 bg-brand-accent/20 mix-blend-overlay"
                            ></div>
                        </div>
                        <div>
                            <h4 class="font-bold text-white">{person.name}</h4>
                            <span
                                class="text-xs text-brand-accent uppercase tracking-wider"
                                >{person.role}</span
                            >
                        </div>
                    </div>
                </div>
            </div>
        {/each}
    </div>
</section>
