<script lang="ts">
    import { ExternalLink, Github } from "lucide-svelte";

    export let title: string;
    export let description: string;
    export let tags: string[] = [];
    export let image: string = "";
    export let demoUrl: string = "#";
    export let repoUrl: string = "#";
    export let type: string = "Web App"; // Default type
</script>

<div class="group relative pt-16 px-4 pb-4 overflow-visible">
    <!-- Floating Mockup Area -->
    <div
        class="relative z-10 mb-[-40px] px-6 transition-transform duration-700 ease-out group-hover:-translate-y-4"
    >
        <div
            class="aspect-[4/3] rounded-2xl bg-[#1a1a1a] border border-white/10 overflow-hidden shadow-[0_15px_40px_rgba(0,0,0,0.5)] relative"
        >
            {#if image}
                <img
                    src={image}
                    alt={title}
                    class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
            {:else}
                <div
                    class="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-900 to-black"
                >
                    <div class="flex flex-col items-center gap-2 opacity-10">
                        <div
                            class="w-8 h-8 rounded-xl border border-dashed border-white"
                        ></div>
                        <span
                            class="text-[8px] font-mono tracking-widest uppercase"
                            >No Preview</span
                        >
                    </div>
                </div>
            {/if}

            <!-- Type Badge (Always Visible) -->
            <div
                class="absolute top-4 left-4 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-xl border border-white/10 text-[8px] font-black text-white/60 uppercase tracking-widest z-20"
            >
                {type}
            </div>
        </div>
    </div>

    <!-- Content Area (The "Border" section) -->
    <div
        class="relative bg-[#0f0f0f] border border-white/5 rounded-[32px] p-6 pt-12 transition-all duration-500 group-hover:border-brand-accent/20 group-hover:bg-[#121212] shadow-2xl"
    >
        <!-- Header: Title & Action Icons -->
        <div class="flex items-center justify-between gap-4 mb-3">
            <h3
                class="text-xl md:text-2xl font-bold text-white tracking-tighter truncate group-hover:text-brand-accent transition-colors duration-300"
            >
                {title}
            </h3>

            <div class="flex gap-2 shrink-0">
                <a
                    href={demoUrl}
                    target="_blank"
                    class="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/70 hover:bg-white hover:text-black transition-all duration-300"
                    title="Live Demo"
                >
                    <ExternalLink size={16} strokeWidth={2.5} />
                </a>
                <a
                    href={repoUrl}
                    target="_blank"
                    class="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/70 hover:bg-white hover:text-black transition-all duration-300 shadow-xl"
                    title="GitHub"
                >
                    <Github size={16} strokeWidth={2.5} />
                </a>
            </div>
        </div>

        <!-- Hashtags (Single Line Marquee) -->
        <div class="overflow-hidden mb-4 relative">
            <div class="flex gap-3 whitespace-nowrap marquee-tags">
                <div class="flex gap-3 animate-marquee-simple">
                    {#each tags as tag}
                        <span
                            class="text-[9px] font-black text-gray-600 font-mono uppercase tracking-wider"
                        >
                            #{tag.replace(/\s+/g, "")}
                        </span>
                    {/each}
                    <!-- Duplicate for seamless loop if needed, but for simple scroll we just need one set if short, 
                         or a proper marquee if many. -->
                </div>
            </div>
            <div
                class="absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-[#0f0f0f] to-transparent group-hover:from-[#121212] transition-colors z-10"
            ></div>
        </div>

        <p class="text-gray-500 text-xs font-medium truncate opacity-70">
            {description}
        </p>
    </div>
</div>

<style>
    .marquee-tags {
        mask-image: linear-gradient(to right, black 80%, transparent 100%);
    }

    @keyframes marquee-simple {
        0% {
            transform: translateX(0);
        }
        100% {
            transform: translateX(-50%);
        }
    }

    /* Only animate if content overflows or if we have many tags */
    .animate-marquee-simple {
        display: inline-flex;
        /* Defaulting to no animation unless specifically needed or requested as continuous */
        /* For now, let's make it scroll on hover or if the user wants auto-scroll */
        animation: marquee-simple 20s linear infinite;
        animation-play-state: paused;
    }

    .group:hover .animate-marquee-simple {
        animation-play-state: running;
    }
</style>
