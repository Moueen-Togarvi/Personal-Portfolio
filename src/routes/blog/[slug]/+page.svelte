<script lang="ts">
    import BlogShell from "$lib/themes/shared/BlogShell.svelte";
    import BrandIcon from "$lib/themes/shared/BrandIcon.svelte";
    import { page } from "$app/state";
    import { ArrowRight, Calendar, Clock, Link as LinkIcon, Check } from "lucide-svelte";
    import DOMPurify from "isomorphic-dompurify";

    let { data } = $props();
    const post = $derived(data.post);
    const html = $derived(DOMPurify.sanitize(post.content));

    let progress = $state(0);
    let copied = $state(false);

    function onScroll() {
        const el = document.documentElement;
        const max = el.scrollHeight - el.clientHeight;
        progress = max > 0 ? (el.scrollTop / max) * 100 : 0;
    }

    async function copyLink() {
        await navigator.clipboard.writeText(page.url.href);
        copied = true;
        setTimeout(() => (copied = false), 1600);
    }

    const longDate = (d: string) => {
        const date = new Date(d);
        return isNaN(date.getTime())
            ? d
            : date.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
    };
</script>

<svelte:window onscroll={onScroll} />

<svelte:head>
    <title>{post.title} | {post.authorName}</title>
    <meta name="description" content={post.excerpt} />
</svelte:head>

<div class="progress" style="width: {progress}%"></div>

<BlogShell>
    <article>
        <header>
            <span class="cat">{post.category}</span>
            <h1>{post.title}</h1>
            <p class="excerpt">{post.excerpt}</p>
            <div class="meta">
                <span class="author"><img src="/avatar.webp" alt="" width="34" height="34" /><span><b>{post.authorName}</b><small>{post.authorRole}</small></span></span>
                <span><Calendar size={14} />{longDate(post.date)}</span>
                <span><Clock size={14} />{post.readTime}</span>
            </div>
        </header>

        <div class="content">
            {@html html}
        </div>

        {#if post.tags?.length}
            <div class="tags">
                {#each post.tags as t}<span>#{t}</span>{/each}
            </div>
        {/if}

        <div class="share">
            <span>Share</span>
            <a
                href="https://x.com/intent/post?text={encodeURIComponent(post.title)}&url={encodeURIComponent(page.url.href)}"
                target="_blank"
                rel="noopener"
                aria-label="Share on X"><BrandIcon name="x" size={14} /></a
            >
            <a
                href="https://www.linkedin.com/sharing/share-offsite/?url={encodeURIComponent(page.url.href)}"
                target="_blank"
                rel="noopener"
                aria-label="Share on LinkedIn"><BrandIcon name="linkedin" size={14} /></a
            >
            <button onclick={copyLink} aria-label="Copy link">
                {#if copied}<Check size={14} />{:else}<LinkIcon size={14} />{/if}
            </button>
        </div>
    </article>

    {#if data.next}
        <a class="next" href="/blog/{data.next.slug}">
            <small>Read next</small>
            <h2>{data.next.title}</h2>
            <p>{data.next.excerpt}</p>
            <span class="go">Continue reading <ArrowRight size={14} /></span>
        </a>
    {/if}
</BlogShell>

<style>
    .progress {
        position: fixed;
        top: 0;
        left: 0;
        height: 2px;
        z-index: 50;
        background: #3b82f6;
        box-shadow: 0 0 10px #3b82f6;
    }
    article {
        max-width: 680px;
    }
    .cat {
        display: inline-block;
        padding: 1px 10px;
        border-radius: 6px;
        background: rgba(59, 130, 246, 0.12);
        border: 1px solid rgba(59, 130, 246, 0.35);
        color: #93b4ff;
        font-size: 12.5px;
    }
    h1 {
        font-size: clamp(32px, 6vw, 48px);
        line-height: 1.1;
        margin: 16px 0 14px;
    }
    .excerpt {
        color: var(--muted);
        font-size: 16px;
        margin: 0 0 26px;
    }
    .meta {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 18px;
        padding: 18px 0;
        border-top: 1px solid var(--line);
        border-bottom: 1px solid var(--line);
        font-size: 13px;
        color: var(--muted);
    }
    .meta > span {
        display: inline-flex;
        align-items: center;
        gap: 7px;
    }
    .author img {
        width: 34px;
        height: 34px;
        border-radius: 50%;
        object-fit: cover;
    }
    .author > span {
        display: flex;
        flex-direction: column;
        line-height: 1.3;
    }
    .author b {
        color: var(--fg);
        font-weight: 600;
    }
    .author small {
        font-size: 11.5px;
    }
    .content {
        margin-top: 34px;
        font-size: 16.5px;
        line-height: 1.85;
        color: #d9d8d3;
    }
    .content :global(p) {
        margin: 0 0 1.3em;
    }
    .content :global(a) {
        color: #93b4ff;
        border-bottom: 1px solid rgba(147, 180, 255, 0.35);
    }
    .content :global(a:hover) {
        border-color: #93b4ff;
    }
    .content :global(strong) {
        color: var(--fg);
        font-weight: 600;
    }
    .content :global(:is(h2, h3)) {
        color: var(--fg);
        margin: 1.8em 0 0.6em;
        line-height: 1.25;
    }
    .content :global(ul),
    .content :global(ol) {
        padding-left: 1.3em;
        margin: 0 0 1.3em;
        list-style: revert;
    }
    .content :global(pre) {
        background: var(--card);
        border: 1px solid var(--line);
        border-radius: 12px;
        padding: 16px;
        overflow-x: auto;
        font-size: 14px;
    }
    .content :global(code) {
        font-size: 0.9em;
    }
    .content :global(blockquote) {
        margin: 0 0 1.3em;
        padding-left: 16px;
        border-left: 2px solid #3b82f6;
        color: var(--muted);
    }
    .content :global(img) {
        border-radius: 12px;
        max-width: 100%;
    }
    .tags {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin-top: 28px;
    }
    .tags span {
        padding: 2px 10px;
        border-radius: 999px;
        background: var(--chip);
        border: 1px solid var(--line);
        font-size: 12.5px;
        color: var(--muted);
    }
    .share {
        display: flex;
        align-items: center;
        gap: 8px;
        margin-top: 28px;
        font-size: 13px;
        color: var(--muted);
    }
    .share span {
        margin-right: 4px;
    }
    .share a,
    .share button {
        width: 34px;
        height: 34px;
        display: grid;
        place-items: center;
        border-radius: 10px;
        background: var(--card);
        border: 1px solid var(--line);
        color: var(--muted);
        cursor: pointer;
    }
    .share a:hover,
    .share button:hover {
        color: var(--fg);
    }
    .next {
        display: block;
        margin-top: 56px;
        padding: 22px 24px;
        border-radius: 16px;
        background: var(--card);
        border: 1px solid var(--line);
        transition: border-color 0.2s;
    }
    .next:hover {
        border-color: color-mix(in srgb, var(--fg) 25%, transparent);
    }
    .next small {
        font-size: 11px;
        letter-spacing: 0.18em;
        text-transform: uppercase;
        color: var(--muted);
    }
    .next h2 {
        font-size: 22px;
        margin: 6px 0;
        line-height: 1.3;
    }
    .next p {
        margin: 0 0 10px;
        color: var(--muted);
        font-size: 14px;
    }
    .go {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-size: 13px;
    }
</style>
