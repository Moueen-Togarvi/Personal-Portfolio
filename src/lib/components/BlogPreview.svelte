<script lang="ts">
    import { reveal } from "$lib/actions/reveal";
    import Typewriter from "./Typewriter.svelte";
    import { ArrowRight, Calendar, Clock, Tag } from "lucide-svelte";

    const titles = ["Latest Insights", "Digital Thoughts", "Tech Architecture"];

    const posts = [
        {
            title: "Architecting the Future of SvelteKit",
            excerpt:
                "Exploring the next generation of web performance and developer experience with modern primitives like runes and advanced hydration strategies.",
            date: "Jan 15, 2026",
            readTime: "5 min read",
            slug: "sveltekit-future",
            category: "Development",
            tags: ["SvelteKit", "Performance", "Web-Standards"],
        },
        {
            title: "The Human Element in AI Design",
            excerpt:
                "How to build intelligent interfaces that feel personal, intuitive, and truly architected for people rather than just data points.",
            date: "Jan 10, 2026",
            readTime: "8 min read",
            slug: "ai-design-human",
            category: "AI & UI",
            tags: ["AI", "UX", "Product-Design"],
        },
        {
            title: "Scaling SaaS: From Zero to One",
            excerpt:
                "A technical deep dive into building robust architectures that grow with your user base seamlessly across different cloud environments.",
            date: "Jan 05, 2026",
            readTime: "12 min read",
            slug: "scaling-saas",
            category: "Architecture",
            tags: ["Backend", "Cloud", "Scale"],
        },
    ];
</script>

<section id="blog-preview" class="py-24 px-4 max-w-7xl mx-auto overflow-hidden">
    <div class="mb-12">
        <h2 class="text-4xl font-bold mb-4 h-[1.2em] flex items-center">
            <Typewriter words={titles} />
        </h2>
        <p class="text-gray-500 max-w-xl">
            Technical deep dives and reflections on building high-performance
            digital architectures.
        </p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {#each posts as post, i}
            <a
                href="/blog/{post.slug}"
                use:reveal={{ delay: i * 150 }}
                class="group relative flex flex-col gap-8 p-8 rounded-[40px] bg-brand-charcoal border border-white/5 transition-all duration-500 hover:border-brand-accent/30 spotlight-card overflow-hidden h-full"
            >
                <div class="spotlight-overlay"></div>

                <div class="relative z-10 flex flex-col h-full w-full">
                    <!-- Top Meta -->
                    <div class="flex items-center justify-between mb-6">
                        <span
                            class="px-3 py-1 rounded-full bg-brand-accent/10 border border-brand-accent/20 text-[10px] font-black text-brand-accent uppercase tracking-widest"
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
                        class="text-2xl font-bold text-white mb-4 group-hover:text-brand-accent transition-colors leading-tight tracking-tight"
                    >
                        {post.title}
                    </h3>

                    <p class="text-gray-500 leading-relaxed mb-6 line-clamp-2">
                        {post.excerpt}
                    </p>

                    <!-- Tags -->
                    <div class="flex flex-wrap gap-2 mb-8 mt-auto">
                        {#each post.tags as tag}
                            <span
                                class="flex items-center gap-1 text-[9px] font-bold text-gray-600 uppercase tracking-widest"
                            >
                                <Tag size={10} from="lucide-svelte" />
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
    </div>

    <div class="mt-16 text-center" use:reveal={{ delay: 500 }}>
        <a
            href="/blog"
            class="inline-flex items-center gap-3 px-8 py-4 bg-white/5 text-white font-bold rounded-full border border-white/10 hover:bg-white/10 transition-all duration-300"
        >
            View All Insights
            <ArrowRight size={18} class="text-brand-accent" />
        </a>
    </div>
</section>

<style>
    /* Spotlight overlay styling if not handled globally */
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
    .spotlight-card:hover .spotlight-overlay {
        opacity: 1;
    }
</style>
