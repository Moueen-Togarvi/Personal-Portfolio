<script lang="ts">
    import { page } from "$app/stores";
    import { reveal } from "$lib/actions/reveal";
    import {
        ArrowLeft,
        Calendar,
        Clock,
        Share2,
        Linkedin,
        Link as LinkIcon,
        ChevronRight,
        User,
    } from "lucide-svelte";
    import { onMount } from "svelte";
    import { fly, fade } from "svelte/transition";
    import DOMPurify from "isomorphic-dompurify";
    import type { PageData } from "./$types";

    export let data: PageData;
    $: post = data.post;

    let scrollProgress = 0;

    function updateScrollProgress() {
        const winScroll = document.documentElement.scrollTop;
        const height =
            document.documentElement.scrollHeight -
            document.documentElement.clientHeight;
        scrollProgress = (winScroll / height) * 100;
    }

    onMount(() => {
        window.addEventListener("scroll", updateScrollProgress);
        return () => window.removeEventListener("scroll", updateScrollProgress);
    });

    const sharePost = () => {
        if (navigator.share) {
            navigator.share({
                title: post?.title,
                url: window.location.href,
            });
        }
    };
</script>

<svelte:head>
    <title>{post?.title || "Blog Post"} | Moueen Togarvi</title>
    <meta name="description" content={post?.excerpt} />
</svelte:head>

{#if post}
    <!-- Reading Progress Bar -->
    <div class="fixed top-0 left-0 w-full h-1 z-[100] bg-white/5">
        <div
            class="h-full bg-brand-accent transition-all duration-150"
            style="width: {scrollProgress}%"
        ></div>
    </div>

    <div class="min-h-screen pt-32 sm:pt-40 pb-32 px-4 bg-brand-black relative">
        <!-- Background Accents -->
        <div
            class="absolute top-0 right-1/4 w-[500px] h-[500px] bg-brand-accent/5 blur-[120px] rounded-full -z-10"
        ></div>
        <div
            class="absolute bottom-0 left-1/4 w-[600px] h-[600px] bg-emerald-500/5 blur-[150px] rounded-full -z-10"
        ></div>

        <article class="max-w-3xl mx-auto relative z-10">
            <!-- Navigation Back -->
            <a
                href="/blog"
                class="inline-flex items-center gap-2 text-gray-500 hover:text-white transition-colors mb-12 group font-medium"
            >
                <ArrowLeft
                    size={18}
                    class="group-hover:-translate-x-1 transition-transform"
                />
                <span>Back to Architecture</span>
            </a>

            <!-- Header Section -->
            <header class="mb-16" in:fade={{ duration: 800 }}>
                <div class="flex items-center gap-3 mb-6">
                    <span
                        class="px-3 py-1.5 rounded-full bg-brand-accent/15 backdrop-blur-xl border border-brand-accent/30 text-[10px] font-black text-brand-accent uppercase tracking-widest"
                    >
                        {post.category}
                    </span>
                </div>

                <h1
                    class="text-4xl sm:text-5xl md:text-7xl font-black text-white tracking-tighter leading-[0.9] mb-8"
                >
                    {post.title}
                </h1>

                <div
                    class="flex flex-wrap items-center gap-6 mt-8 py-8 border-y border-white/5"
                >
                    <!-- Author -->
                    <div class="flex items-center gap-3">
                        <img
                            src={post.authorAvatar}
                            alt={post.authorName}
                            class="w-10 h-10 rounded-full border border-white/10"
                        />
                        <div>
                            <p
                                class="text-sm font-bold text-white leading-tight"
                            >
                                {post.authorName}
                            </p>
                            <p
                                class="text-[10px] text-gray-500 font-black uppercase tracking-widest"
                            >
                                {post.authorRole}
                            </p>
                        </div>
                    </div>

                    <!-- Meta -->
                    <div
                        class="flex items-center gap-6 ml-auto md:ml-0 text-[11px] text-gray-400 font-bold uppercase tracking-wider"
                    >
                        <div class="flex items-center gap-2">
                            <Calendar size={14} class="text-brand-accent" />
                            {post.date}
                        </div>
                        <div class="flex items-center gap-2">
                            <Clock size={14} class="text-brand-accent" />
                            {post.readTime}
                        </div>
                    </div>

                    <!-- Share -->
                    <div class="ml-auto flex items-center gap-3">
                        <a
                            href="https://twitter.com/intent/tweet?text={encodeURIComponent(
                                post.title,
                            )}&url={encodeURIComponent($page.url.href)}"
                            target="_blank"
                            class="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:border-white/20 transition-all"
                            aria-label="Share on X"
                        >
                            <svg
                                viewBox="0 0 24 24"
                                class="w-[18px] h-[18px]"
                                fill="currentColor"
                            >
                                <path
                                    d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"
                                />
                            </svg>
                        </a>
                        <button
                            class="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:border-white/20 transition-all"
                        >
                            <Linkedin size={18} />
                        </button>
                        <button
                            on:click={sharePost}
                            class="w-10 h-10 flex items-center justify-center rounded-full bg-brand-accent/10 border border-brand-accent/20 text-brand-accent hover:bg-brand-accent/20 transition-all"
                        >
                            <Share2 size={18} />
                        </button>
                    </div>
                </div>
            </header>

            <!-- Main Content -->
            <div
                class="prose prose-invert prose-emerald max-w-none
                prose-h2:text-3xl sm:prose-h2:text-4xl prose-h2:font-black prose-h2:tracking-tighter prose-h2:text-white prose-h2:mb-8 prose-h2:mt-16
                prose-p:text-lg sm:prose-p:text-xl prose-p:leading-relaxed prose-p:text-gray-400 prose-p:mb-8
                prose-blockquote:border-l-4 prose-blockquote:border-brand-accent prose-blockquote:bg-brand-accent/5 prose-blockquote:p-6 sm:prose-blockquote:p-8 prose-blockquote:rounded-r-2xl prose-blockquote:italic prose-blockquote:text-white prose-blockquote:text-xl sm:prose-blockquote:text-2xl
                prose-pre:bg-brand-charcoal prose-pre:border prose-pre:border-white/5 prose-pre:rounded-2xl sm:prose-pre:rounded-3xl prose-pre:p-6 sm:prose-pre:p-8
                "
            >
                {@html DOMPurify.sanitize(post.content)}
            </div>

            <!-- Footer Tags -->
            <footer class="mt-20 pt-12 border-t border-white/5">
                <div class="flex flex-wrap gap-2">
                    {#each post.tags as tag}
                        <span
                            class="px-3 py-1.5 rounded-full bg-brand-accent/5 border border-brand-accent/10 text-[10px] font-black text-brand-accent uppercase tracking-widest"
                        >
                            #{tag}
                        </span>
                    {/each}
                </div>

                {#if data.nextPost}
                    <div
                        class="mt-24 p-8 sm:p-12 rounded-[32px] sm:rounded-[40px] bg-brand-charcoal border border-white/5 relative overflow-hidden group"
                    >
                        <div class="relative z-10">
                            <p
                                class="text-[10px] text-brand-accent font-black uppercase tracking-[0.2em] mb-4"
                            >
                                Read Next
                            </p>
                            <h4
                                class="text-3xl font-black text-white mb-6 tracking-tighter"
                            >
                                {data.nextPost.title}
                            </h4>
                            <a
                                href="/blog/{data.nextPost.slug}"
                                class="inline-flex items-center gap-2 text-white font-bold group/link"
                            >
                                <span>Deep Dive</span>
                                <ChevronRight
                                    size={20}
                                    class="text-brand-accent group-hover/link:translate-x-1 transition-transform"
                                />
                            </a>
                        </div>
                    </div>
                {/if}
            </footer>
        </article>
    </div>
{:else}
    <div class="min-h-screen flex items-center justify-center bg-brand-black">
        <div class="text-center">
            <h1 class="text-8xl font-black text-white tracking-tighter mb-4">
                404
            </h1>
            <p class="text-gray-500 mb-8 font-medium">
                Article lost in the digital void.
            </p>
            <a
                href="/blog"
                class="px-8 py-4 rounded-2xl bg-brand-accent/10 border border-brand-accent/20 text-brand-accent font-black"
                >Return Home</a
            >
        </div>
    </div>
{/if}

<style>
    /* Custom styles for the HTML content injected via @html */
    :global(.prose .code-block) {
        margin: 2rem 0;
    }
    :global(.prose code) {
        font-family: "JetBrains Mono", monospace;
        color: #10b981;
    }
</style>
