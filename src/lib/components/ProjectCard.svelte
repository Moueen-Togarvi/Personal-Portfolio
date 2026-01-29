<script lang="ts">
    import { ExternalLink, Github, ArrowUpRight } from "lucide-svelte";

    export let title: string;
    export let description: string;
    export let tags: string[] = [];
    export let image: string = "";
    export let demoUrl: string = "#";
    export let repoUrl: string = "#";
    export let type: string = "Web App";
    export let glassBottom: string = "8px";
    export let glassSide: string = "12px";
</script>

<!-- Ultra Minimal + Glass Sheet Design (Hanging Layout) -->
<div class="group relative aspect-[4/3] w-full z-0">
    <!-- 1. Main Image Container (Clipped & Rounded) -->
    <div
        class="absolute inset-0 rounded-[32px] overflow-hidden bg-brand-charcoal border border-white/5 shadow-2xl transition-all duration-500 group-hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] z-0"
    >
        <!-- Background Image -->
        {#if image}
            <img
                src={image}
                alt={title}
                class="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
        {:else}
            <div
                class="absolute inset-0 bg-gradient-to-br from-brand-charcoal to-[#0d0d0d] flex items-center justify-center opacity-50"
            >
                <span
                    class="text-xs font-mono uppercase tracking-widest text-white/20"
                    >No Preview</span
                >
            </div>
        {/if}

        <!-- Gradient Overlay -->
        <div
            class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-80"
        ></div>

        <!-- Top Badges -->
        <div
            class="absolute top-5 left-5 right-5 flex justify-between items-start z-10"
        >
            <div
                class="px-3 py-1.5 rounded-full bg-black/20 backdrop-blur-md border border-white/10 text-[10px] font-bold uppercase tracking-widest text-white/80"
            >
                {type}
            </div>
        </div>
    </div>

    <!-- 2. Glass Sheet Overlay (Hanging Outside) -->
    <!-- Positioned relative to outer container, with negative bottom to hang out -->
    <div
        style="bottom: -48px; left: {glassSide}; right: {glassSide};"
        class="absolute rounded-[24px] bg-brand-charcoal/80 backdrop-blur-xl border border-white/10 p-4 flex flex-col justify-end transition-all duration-300 group-hover:bg-brand-charcoal/95 group-hover:border-emerald-500/20 shadow-xl z-20"
    >
        <!-- Title & Actions Row -->
        <div class="flex items-start justify-between gap-4 mb-1.5">
            <h3
                class="text-base font-bold text-white tracking-tight leading-tight"
            >
                {title}
            </h3>
            <div class="flex gap-1.5 shrink-0">
                <a
                    href={demoUrl}
                    target="_blank"
                    class="w-7 h-7 rounded-full bg-white/10 hover:bg-emerald-500 text-white hover:text-black flex items-center justify-center transition-all"
                    title="Demo"
                >
                    <ExternalLink size={12} />
                </a>
                <a
                    href={repoUrl}
                    target="_blank"
                    class="w-7 h-7 rounded-full bg-white/5 border border-white/10 hover:bg-white hover:text-black text-gray-300 flex items-center justify-center transition-all"
                    title="Code"
                >
                    <Github size={12} />
                </a>
            </div>
        </div>

        <!-- Description -->
        <p class="text-[10px] text-gray-400 leading-relaxed line-clamp-2 mb-2">
            {description}
        </p>

        <!-- Tags -->
        <div class="flex flex-wrap gap-1.5">
            {#each tags.slice(0, 3) as tag}
                <span
                    class="text-[9px] font-medium text-emerald-400 bg-emerald-500/10 border border-emerald-500/10 px-2 py-0.5 rounded-md"
                >
                    #{tag}
                </span>
            {/each}
        </div>
    </div>
</div>
