<script lang="ts">
    import BlogShell from "$lib/themes/shared/BlogShell.svelte";
    import { ArrowRight, Calendar, Search, X } from "lucide-svelte";

    let { data } = $props();
    const posts = $derived(data.posts);

    let query = $state("");
    let tag = $state("all");

    const tags = $derived(["all", ...new Set(posts.flatMap((p) => p.tags ?? []))]);
    const shown = $derived(
        posts.filter((p) => {
            const q = query.trim().toLowerCase();
            const matchesQuery =
                !q ||
                p.title.toLowerCase().includes(q) ||
                p.excerpt.toLowerCase().includes(q) ||
                p.category.toLowerCase().includes(q);
            return matchesQuery && (tag === "all" || p.tags?.includes(tag));
        }),
    );

    const longDate = (d: string) => {
        const date = new Date(d);
        return isNaN(date.getTime())
            ? d
            : date.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
    };
</script>

<svelte:head>
    <title>Blog | {data.profile?.name}</title>
    <meta name="description" content="Writing by {data.profile?.name} on building for the web." />
</svelte:head>

<BlogShell>
    <h1>Blog</h1>
    <p class="intro">Notes on building for the web, my journey, and the things I learn along the way.</p>

    <div class="tools">
        <label class="search">
            <Search size={15} />
            <input bind:value={query} placeholder="Search posts" aria-label="Search posts" />
            {#if query}<button onclick={() => (query = "")} aria-label="Clear search"><X size={14} /></button>{/if}
        </label>
        <div class="tags">
            {#each tags as t}
                <button class:on={tag === t} onclick={() => (tag = t)}>{t === "all" ? "All" : `#${t}`}</button>
            {/each}
        </div>
    </div>

    <div class="list">
        {#each shown as post (post.slug)}
            <a class="post" href="/blog/{post.slug}">
                <div class="meta">
                    <span class="cat">{post.category}</span>
                    <span><Calendar size={13} />{longDate(post.date)}</span>
                    <span>{post.readTime}</span>
                </div>
                <h2>{post.title}</h2>
                <p>{post.excerpt}</p>
                <span class="more">Read more <ArrowRight size={14} /></span>
            </a>
        {:else}
            <p class="empty">No posts match that search.</p>
        {/each}
    </div>
</BlogShell>

<style>
    h1 {
        font-size: 44px;
        line-height: 1.1;
        margin: 0 0 10px;
    }
    .intro {
        color: var(--muted);
        margin: 0 0 32px;
        max-width: 520px;
    }
    .tools {
        display: flex;
        flex-direction: column;
        gap: 14px;
        margin-bottom: 28px;
    }
    .search {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 9px 14px;
        border-radius: 12px;
        background: var(--card);
        border: 1px solid var(--line);
        color: var(--muted);
    }
    .search input {
        flex: 1;
        background: none;
        border: 0;
        outline: 0;
        color: var(--fg);
        font: inherit;
        font-size: 14px;
        padding: 0;
    }
    .search input:focus {
        box-shadow: none;
    }
    .search button,
    .tags button {
        background: none;
        border: 0;
        color: inherit;
        font: inherit;
        cursor: pointer;
    }
    .tags {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
    }
    .tags button {
        padding: 3px 11px;
        border-radius: 999px;
        background: var(--chip);
        border: 1px solid var(--line);
        color: var(--muted);
        font-size: 12.5px;
    }
    .tags button.on,
    .tags button:hover {
        color: var(--fg);
        border-color: color-mix(in srgb, var(--fg) 30%, transparent);
    }
    .list {
        display: flex;
        flex-direction: column;
        border-top: 1px solid var(--line);
    }
    .post {
        display: block;
        padding: 24px 0;
        border-bottom: 1px solid var(--line);
    }
    .meta {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 14px;
        font-size: 12.5px;
        color: var(--muted);
    }
    .meta span {
        display: inline-flex;
        align-items: center;
        gap: 6px;
    }
    .cat {
        padding: 1px 9px;
        border-radius: 6px;
        background: rgba(59, 130, 246, 0.12);
        border: 1px solid rgba(59, 130, 246, 0.35);
        color: #93b4ff;
    }
    h2 {
        font-size: 24px;
        line-height: 1.25;
        margin: 10px 0 6px;
    }
    .post:hover h2 {
        text-decoration: underline;
        text-decoration-thickness: 1px;
        text-underline-offset: 5px;
    }
    .post p {
        margin: 0 0 12px;
        color: var(--muted);
        font-size: 14px;
    }
    .more {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-size: 13px;
        color: var(--muted);
        transition: gap 0.2s, color 0.2s;
    }
    .post:hover .more {
        gap: 10px;
        color: var(--fg);
    }
    .empty {
        color: var(--muted);
        padding: 32px 0;
    }
</style>
