<script lang="ts">
    import { ExternalLink, Github } from "lucide-svelte";

    export let title: string;
    export let description: string;
    export let tags: string[] = [];
    export let image: string = "";
    export let demoUrl: string = "#";
    export let repoUrl: string = "#";
</script>

<div
    class="group relative rounded-2xl bg-brand-charcoal border border-white/5 overflow-hidden hover:border-brand-accent/50 transition-all duration-300 hover:shadow-2xl hover:shadow-brand-accent/10"
>
    <!-- Image / Placeholder -->
    <div class="h-48 w-full bg-black/50 relative overflow-hidden">
        {#if image}
            <img
                src={image}
                alt={title}
                class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
        {:else}
            <div
                class="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-800 to-black"
            >
                <span class="text-gray-600 font-mono">No Preview</span>
            </div>
        {/if}

        <!-- Overlay on hover -->
        <div
            class="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4 backdrop-blur-sm"
        >
            <a
                href={demoUrl}
                target="_blank"
                class="p-2 bg-white text-black rounded-full hover:scale-110 transition-transform"
                title="View Demo"
            >
                <ExternalLink size={20} />
            </a>
            <a
                href={repoUrl}
                target="_blank"
                class="p-2 bg-white/20 text-white border border-white/20 rounded-full hover:scale-110 transition-transform hover:bg-white/30 backdrop-blur-md flex items-center justify-center"
                title="View Code"
            >
                <img
                    src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg"
                    class="w-5 h-5 invert"
                    alt="GitHub"
                />
            </a>
        </div>
    </div>

    <!-- Content -->
    <div class="p-6">
        <h3
            class="text-xl font-bold mb-2 group-hover:text-brand-accent transition-colors"
        >
            {title}
        </h3>
        <p class="text-gray-400 text-sm mb-4 line-clamp-2">{description}</p>

        <div class="flex flex-wrap gap-2">
            {#each tags as tag}
                <span
                    class="text-xs px-2 py-1 rounded bg-white/5 text-gray-300 border border-white/5"
                >
                    {tag}
                </span>
            {/each}
        </div>
    </div>
</div>
