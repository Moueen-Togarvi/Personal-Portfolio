<script>
    import {
        Github,
        Linkedin,
        Send,
        Heart,
        Coffee,
        Copy,
        Check,
        Zap,
        ArrowUpRight,
    } from "lucide-svelte";

    let { profile = null } = $props();
    const currentYear = new Date().getFullYear();

    let copied = $state(false);
    let email = profile?.email || "moueenuddintogarvi41@gmail.com";

    function copyToClipboard() {
        navigator.clipboard.writeText(email);
        copied = true;
        setTimeout(() => (copied = false), 2000);
    }

    function scrollToTop() {
        window.scrollTo({ top: 0, behavior: "smooth" });
    }
</script>

<footer
    class="relative w-full pt-20 pb-10 mt-20 bg-[#050505] text-gray-400 font-sans overflow-hidden border-t border-white/5"
>
    <!-- 1. Large Watermark (Centered) -->
    <div
        class="absolute -bottom-10 left-1/2 -translate-x-1/2 text-[10rem] sm:text-[15rem] md:text-[20rem] font-black text-white/[0.02] select-none pointer-events-none leading-none z-0 whitespace-nowrap"
    >
        MT
    </div>

    <!-- 2. Bottom Glow (Emerald) -->
    <div
        class="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-emerald-900/10 to-transparent pointer-events-none z-0"
    ></div>

    <div class="relative max-w-7xl mx-auto px-6 z-10">
        <!-- Main Layout: Flex (Left vs Right) -->
        <div
            class="flex flex-col md:flex-row justify-between items-center md:items-center gap-12 md:gap-4 mb-20"
        >
            <!-- LEFT SIDE: Brand & Made With -->
            <div
                class="space-y-6 flex flex-col items-center md:items-start text-center md:text-left"
            >
                <!-- Brand -->
                <div>
                    <h2
                        class="text-3xl font-black text-white tracking-tighter mb-2"
                    >
                        {profile?.name || "Moueen Togarvi"}
                    </h2>
                    <p class="text-sm leading-relaxed text-gray-500 max-w-xs">
                        Engineering solutions, sculpting ideas.
                    </p>
                </div>

                <!-- "Made With" (Animated, Colored Words + Icons) -->
                <div
                    class="flex flex-wrap items-center justify-center md:justify-start gap-2 sm:gap-3 text-xs sm:text-sm font-medium bg-white/5 border border-white/5 rounded-2xl sm:rounded-full px-5 py-2 sm:py-2 w-fit backdrop-blur-sm"
                >
                    <span class="text-gray-500">Made with</span>

                    <!-- SvelteKit -->
                    <span class="flex items-center gap-1.5 text-[#ff3e00]">
                        <Zap size={14} class="fill-current animate-pulse" />
                        SvelteKit
                    </span>

                    <!-- Tea -->
                    <span class="flex items-center gap-1.5 text-amber-500">
                        <Coffee size={14} class="animate-bounce" />
                        Tea
                    </span>

                    <!-- Love -->
                    <span class="flex items-center gap-1.5 text-rose-500">
                        <Heart size={14} class="fill-current animate-ping" />
                        Love
                    </span>
                </div>
            </div>

            <!-- RIGHT SIDE: Contact & Socials -->
            <div class="flex flex-col items-center md:items-end gap-6">
                <!-- CTA Text -->
                <div class="text-center md:text-right">
                    <h3 class="text-white font-bold text-lg">
                        Have a project in mind?
                    </h3>
                    <p class="text-gray-500 text-sm mt-1">
                        Let's create something extraordinary.
                    </p>
                </div>

                <!-- 1. Email Pill (Copy Action) -->
                <!-- 1. Email Pill (Copy Action) -->
                <button
                    onclick={copyToClipboard}
                    class="group relative overflow-hidden flex items-center gap-3 pl-1 pr-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 hover:bg-emerald-500/20 transition-all cursor-pointer w-fit"
                >
                    <div
                        class="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center shrink-0 text-emerald-500 group-hover:scale-110 transition-transform"
                    >
                        <Send size={14} />
                    </div>
                    <div class="text-left">
                        <span
                            class="block text-[9px] text-emerald-500 font-black uppercase tracking-widest leading-none mb-0.5"
                            >Email Me</span
                        >
                        <span
                            class="block text-xs font-bold text-white group-hover:text-emerald-400 transition-colors"
                            >{email.split("@")[0]}</span
                        >
                    </div>

                    <div
                        class="ml-2 text-emerald-500/50 group-hover:text-emerald-500 transition-colors"
                    >
                        <Copy size={14} />
                    </div>

                    {#if copied}
                        <span
                            class="absolute inset-0 flex items-center justify-center bg-emerald-500 text-black text-xs font-bold animate-in fade-in zoom-in"
                            >Copied!</span
                        >
                    {/if}
                </button>

                <!-- 2. Social Icons & Scroll Top -->
                <div class="flex items-center gap-4">
                    {#if profile?.github}
                        <a
                            href={profile.github}
                            target="_blank"
                            class="group p-2 rounded-full bg-white/5 text-gray-400 border border-white/5 transition-all hover:-translate-y-1 hover:shadow-lg hover:bg-[#333] hover:text-white"
                            aria-label="Github"
                        >
                            <Github
                                size={18}
                                class="transition-transform duration-300 group-hover:scale-125 group-hover:rotate-6 group-hover:fill-current"
                            />
                        </a>
                    {/if}
                    {#if profile?.linkedin}
                        <a
                            href={profile.linkedin}
                            target="_blank"
                            class="group p-2 rounded-full bg-white/5 text-gray-400 border border-white/5 transition-all hover:-translate-y-1 hover:shadow-lg hover:bg-[#0077b5] hover:text-white hover:border-[#0077b5]"
                            aria-label="LinkedIn"
                        >
                            <Linkedin
                                size={18}
                                class="transition-transform duration-300 group-hover:scale-125 group-hover:-rotate-6 group-hover:fill-current"
                            />
                        </a>
                    {/if}
                    <a
                        href={profile?.twitter || "#"}
                        target="_blank"
                        class="group p-2 rounded-full bg-white/5 text-gray-400 border border-white/5 transition-all hover:-translate-y-1 hover:shadow-lg hover:bg-white hover:text-black hover:border-white"
                        aria-label="X (formerly Twitter)"
                    >
                        <svg
                            viewBox="0 0 24 24"
                            class="w-[18px] h-[18px] transition-transform duration-300 group-hover:scale-125 group-hover:rotate-12 group-hover:fill-current"
                            fill="currentColor"
                        >
                            <path
                                d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"
                            />
                        </svg>
                    </a>

                    <!-- Vertical Separator -->
                    <div class="w-px h-6 bg-white/10 mx-2"></div>

                    <!-- Scroll To Top Button -->
                    <button
                        onclick={scrollToTop}
                        class="p-2 rounded-full bg-emerald-500 text-black hover:bg-emerald-400 hover:scale-110 transition-all shadow-lg shadow-emerald-500/20 animate-bounce"
                        title="Back to Top"
                    >
                        <ArrowUpRight size={18} class="-rotate-45" />
                    </button>
                </div>
            </div>
        </div>

        <!-- Create Bottom Bar -->
        <div
            class="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-600 font-medium"
        >
            <div>
                &copy; {currentYear}
                {profile?.name || "Moueen"}. All rights reserved.
            </div>
            <div class="flex items-center gap-2">
                <div
                    class="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"
                ></div>
                <span
                    class="uppercase tracking-widest text-[9px] text-emerald-500/50"
                    >System Operational</span
                >
            </div>
        </div>
    </div>
</footer>
