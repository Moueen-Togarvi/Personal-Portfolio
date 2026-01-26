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
            class="aspect-[4/3] rounded-2xl bg-brand-black border border-white/10 overflow-hidden shadow-[0_15px_40px_rgba(0,0,0,0.5)] relative"
        >
            {#if image}
                <img
                    src={image}
                    alt={title}
                    class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
            {:else}
                <div
                    class="w-full h-full flex items-center justify-center bg-gradient-to-br from-brand-charcoal to-brand-black"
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

    <div
        class="relative bg-brand-charcoal border border-white/5 rounded-[32px] p-6 pt-12 transition-all duration-500 group-hover:border-brand-accent/20 spotlight-card shadow-2xl"
    >
        <div class="spotlight-overlay"></div>
        <!-- Header: Title & Action Icons -->
        <div
            class="flex items-center justify-between gap-4 mb-3 overflow-hidden"
        >
            <div class="flex-grow overflow-hidden relative">
                <div class="marquee-container">
                    <h3
                        class="text-xl md:text-2xl font-bold text-white tracking-tighter whitespace-nowrap inline-block pr-8 group-hover:text-brand-accent transition-colors duration-300"
                    >
                        {title}
                    </h3>
                    <h3
                        class="text-xl md:text-2xl font-bold text-white tracking-tighter whitespace-nowrap inline-block pr-8 group-hover:text-brand-accent transition-colors duration-300 hidden group-hover:inline-block"
                    >
                        {title}
                    </h3>
                </div>
            </div>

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

        <!-- Hashtags (Continuous Marquee) -->
        <div class="overflow-hidden mb-4 relative">
            <div class="marquee-container-fast">
                <div class="flex gap-3 whitespace-nowrap items-center">
                    {#each tags as tag}
                        <span
                            class="text-[9px] font-bold text-white/80 font-mono uppercase tracking-wider shrink-0"
                        >
                            #{tag.replace(/\s+/g, "")}
                        </span>
                    {/each}
                    <!-- Seamless Loop -->
                    {#each tags as tag}
                        <span
                            class="text-[9px] font-bold text-white/80 font-mono uppercase tracking-wider shrink-0"
                        >
                            #{tag.replace(/\s+/g, "")}
                        </span>
                    {/each}
                </div>
            </div>
            <div
                class="absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-brand-charcoal to-transparent z-10"
            ></div>
        </div>

        <!-- Description (Marquee on Hover) -->
        <div class="overflow-hidden relative">
            <div class="marquee-container-slow">
                <p
                    class="text-white text-xs font-bold whitespace-nowrap pr-12 opacity-80 inline-block"
                >
                    {description}
                </p>
                <p
                    class="text-white text-xs font-bold whitespace-nowrap pr-12 opacity-80 hidden group-hover:inline-block"
                >
                    {description}
                </p>
            </div>
        </div>
    </div>
</div>

<style>
    .marquee-container {
        display: inline-flex;
        white-space: nowrap;
    }

    .marquee-container-fast {
        display: flex;
        width: max-content;
    }

    .group:hover .marquee-container-fast {
        animation: marquee-h 20s linear infinite;
    }

    .marquee-container-slow {
        display: inline-flex;
        white-space: nowrap;
    }

    .group:hover .marquee-container-slow {
        animation: marquee-h 15s linear infinite;
    }

    .group:hover .marquee-container {
        animation: marquee-h 10s linear infinite;
    }

    @keyframes marquee-h {
        0% {
            transform: translateX(0);
        }
        100% {
            transform: translateX(-50%);
        }
    }

    /* Edge masking for tags */
    .marquee-container-fast {
        mask-image: linear-gradient(to right, black 80%, transparent 100%);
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
    .group:hover .spotlight-overlay {
        opacity: 1;
    }
</style>
