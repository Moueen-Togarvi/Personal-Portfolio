<script lang="ts">
    import { reveal } from "$lib/actions/reveal";
    import Typewriter from "$lib/components/Typewriter.svelte";
    import { ArrowRight, Calendar, Clock, Search, Tag, X } from "lucide-svelte";
    import type { PageData } from "./$types";

    let { data } = $props();
    const posts = $derived(data.posts);

    const titles = [
        "Insights & Thoughts",
        "Technical Archive",
        "Digital Architecture",
    ];

    let searchQuery = $state("");
    let selectedTag = $state("all");

    // Extract unique tags from all posts
    const allTags = $derived([
        "all",
        ...new Set(posts.flatMap((p) => p.tags || [])),
    ]);

    const filteredPosts = $derived(
        posts.filter((post) => {
            const matchesSearch =
                post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                post.category
                    .toLowerCase()
                    .includes(searchQuery.toLowerCase()) ||
                post.tags.some((t) =>
                    t.toLowerCase().includes(searchQuery.toLowerCase()),
                );

            const matchesTag =
                selectedTag === "all" || post.tags.includes(selectedTag);

            return matchesSearch && matchesTag;
        }),
    );

    // Mouse Spotlight Effect (re-integrating for consistency)
    let cards: HTMLElement[] = [];
    function handleMouseMove(e: MouseEvent) {
        cards.forEach((card) => {
            if (!card) return;
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty("--mouse-x", `${x}px`);
            card.style.setProperty("--mouse-y", `${y}px`);
        });
    }
</script>

<svelte:head>
    <title>Blog | Moueen Togarvi</title>
    <meta
        name="description"
        content="Technical insights and reflections on web development, architecture, and design."
    />
</svelte:head>

<div
    class="min-h-screen pt-40 pb-24 px-4 bg-brand-black relative overflow-hidden"
    onmousemove={handleMouseMove}
    role="region"
    aria-label="Blog Page"
>
    <!-- Background Accents -->
    <div
        class="absolute top-0 left-1/4 w-[500px] h-[500px] bg-brand-accent/5 blur-[120px] rounded-full -z-10 animate-pulse"
    ></div>
    <div
        class="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-emerald-500/5 blur-[150px] rounded-full -z-10"
    ></div>

    <div class="max-w-7xl mx-auto relative z-10">
        <!-- Header -->
        <div class="mb-20 text-center">
            <div class="flex justify-center mb-6">
                <span
                    class="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-500 font-bold tracking-widest uppercase flex items-center gap-2"
                >
                    <span class="relative flex h-2 w-2">
                        <span
                            class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"
                        ></span>
                        <span
                            class="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"
                        ></span>
                    </span>
                    Blog
                </span>
            </div>
            <h1
                class="text-5xl md:text-7xl font-black mb-6 tracking-tighter leading-[0.9] text-white"
            >
                <span
                    class="font-serif italic font-light tracking-tight bg-gradient-to-r from-white via-gray-400 to-white bg-clip-text text-transparent pb-4 inline-block"
                >
                    <Typewriter words={titles} />
                </span>
            </h1>
            <p
                class="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto leading-relaxed"
            >
                Exploring the intersection of robust backend engineering and
                high-fidelity frontend aesthetics.
            </p>
        </div>

        <!-- Search & Filter Bar -->
        <div use:reveal class="mb-16 flex flex-col gap-8 max-w-2xl mx-auto">
            <div class="relative group/search">
                <div
                    class="absolute inset-y-0 left-6 flex items-center pointer-events-none transition-colors group-focus-within/search:text-emerald-500"
                >
                    <Search size={18} class="text-gray-500" />
                </div>
                <input
                    type="text"
                    bind:value={searchQuery}
                    placeholder="Search articles, tags, or categories..."
                    class="w-full bg-brand-charcoal border border-white/10 rounded-full py-4 pl-14 pr-14 text-white placeholder:text-gray-600 focus:outline-none focus:border-brand-accent/40 transition-all shadow-2xl"
                />
                {#if searchQuery}
                    <button
                        onclick={() => (searchQuery = "")}
                        class="absolute inset-y-0 right-6 flex items-center text-gray-500 hover:text-white transition-colors"
                    >
                        <X size={18} />
                    </button>
                {/if}
            </div>

            <!-- Tag Cloud -->
            <div class="flex flex-wrap items-center justify-center gap-2">
                {#each allTags as tag}
                    <button
                        onclick={() => (selectedTag = tag)}
                        class="px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all duration-300 border
                            {selectedTag === tag
                            ? 'bg-brand-accent/20 border-brand-accent/50 text-brand-accent shadow-[0_0_15px_rgba(16,185,129,0.2)]'
                            : 'bg-white/[0.03] border-white/5 text-gray-500 hover:bg-white/[0.05] hover:border-white/10 hover:text-gray-300'}"
                    >
                        {tag}
                    </button>
                {/each}
            </div>
        </div>

        <!-- Blog Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {#each filteredPosts as post, i}
                <a
                    href="/blog/{post.slug}"
                    bind:this={cards[i]}
                    use:reveal={{ delay: i * 100 }}
                    class="group relative flex flex-col gap-6 p-8 rounded-[40px] bg-brand-charcoal border border-white/5 transition-all duration-500 hover:border-brand-accent/30 spotlight-card overflow-hidden h-full"
                >
                    <div class="spotlight-overlay"></div>

                    <div class="relative z-10 flex flex-col h-full w-full">
                        <!-- Top Meta -->
                        <div class="flex items-center justify-between mb-6">
                            <span
                                class="px-3 py-1.5 rounded-full bg-brand-accent/15 backdrop-blur-xl border border-brand-accent/30 text-[10px] font-black text-brand-accent uppercase tracking-widest"
                            >
                                {post.category}
                            </span>
                            <div
                                class="flex items-center gap-3 text-[10px] text-gray-500 font-bold uppercase tracking-wider"
                            >
                                <span class="flex items-center gap-1"
                                    ><Calendar size={12} /> {post.date}</span
                                >
                                <span class="flex items-center gap-1"
                                    ><Clock size={12} /> {post.readTime}</span
                                >
                            </div>
                        </div>

                        <h3
                            class="text-2xl md:text-4xl font-black text-white mb-4 group-hover:text-brand-accent transition-colors leading-tight tracking-tight"
                        >
                            {post.title}
                        </h3>

                        <p
                            class="text-gray-500 leading-relaxed mb-6 line-clamp-2 font-medium"
                        >
                            {post.excerpt}
                        </p>

                        <!-- Tags -->
                        <div class="flex flex-wrap gap-2 mb-8 mt-auto">
                            {#each post.tags as tag}
                                <span
                                    class="flex items-center gap-1 text-[9px] font-black text-brand-accent/60 uppercase tracking-widest bg-brand-accent/5 px-2 py-1 rounded-full border border-brand-accent/10 shadow-sm transition-colors group-hover:bg-brand-accent/10"
                                >
                                    <Tag
                                        size={10}
                                        class="text-brand-accent/40"
                                    />
                                    {tag}
                                </span>
                            {/each}
                        </div>

                        <div
                            class="flex items-center gap-2 text-white font-bold text-sm group-hover:gap-3 transition-all pt-6 border-t border-white/5"
                        >
                            <span>Read Full Story</span>
                            <ArrowRight size={16} class="text-brand-accent" />
                        </div>
                    </div>
                </a>
            {/each}

            {#if filteredPosts.length === 0}
                <div class="col-span-full py-20 text-center" use:reveal>
                    <p class="text-gray-500 text-lg">
                        No articles found matching "{searchQuery}" or tag "{selectedTag}".
                    </p>
                </div>
            {/if}
        </div>
    </div>
</div>

<style>
    .spotlight-card {
        --mouse-x: 0px;
        --mouse-y: 0px;
    }
    .spotlight-overlay {
        position: absolute;
        inset: 0;
        pointer-events: none;
        background: radial-gradient(
            600px circle at var(--mouse-x) var(--mouse-y),
            rgba(16, 185, 129, 0.08),
            transparent 40%
        );
        opacity: 0;
        transition: opacity 0.5s;
        z-index: 1;
    }
    .spotlight-card:hover .spotlight-overlay {
        opacity: 1;
    }
</style>
