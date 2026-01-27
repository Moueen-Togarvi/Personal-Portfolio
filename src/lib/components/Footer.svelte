<script>
    import {
        Github,
        Linkedin,
        Twitter,
        Send,
        Heart,
        Coffee,
        Copy,
        Check,
        Zap,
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
</script>

<footer
    class="w-full pt-24 pb-8 mt-20 border-t border-white/5 bg-[#050505] text-gray-400 font-sans"
>
    <div
        class="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 mb-24"
    >
        <!-- Col 1: Brand & Socials -->
        <div class="space-y-8">
            <div class="space-y-4">
                <h2 class="text-5xl font-black text-white tracking-tighter">
                    {profile?.name?.split(" ")[0] || "Moueen"}
                </h2>
                <p
                    class="text-base leading-relaxed max-w-md text-gray-500 font-medium"
                >
                    Engineering solutions, sculpting ideas. Building digital
                    products with a focus on experience and performance.
                </p>
            </div>

            <!-- Animated Created With Section -->
            <div
                class="flex flex-wrap items-center gap-2 text-sm font-medium text-gray-500 bg-white/5 px-4 py-2 rounded-full w-fit border border-white/5"
            >
                <span>Created with</span>

                <!-- SvelteKit -->
                <span class="flex items-center gap-1.5 text-[#ff3e00]">
                    <Zap size={14} class="fill-current animate-pulse" />
                    SvelteKit
                </span>
                <span class="text-gray-700">|</span>

                <!-- Tea -->
                <span class="flex items-center gap-1.5 text-amber-600">
                    <Coffee size={14} class="animate-bounce" />
                    Tea
                </span>
                <span class="text-gray-700">|</span>

                <!-- Love -->
                <span class="flex items-center gap-1.5 text-rose-500">
                    <Heart size={14} class="fill-current animate-ping" />
                    Love
                </span>
            </div>

            <div class="flex gap-4">
                {#if profile?.github}
                    <a
                        href={profile.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        class="p-2 rounded-full bg-white/5 border border-white/5 text-gray-400 hover:text-white hover:bg-white/10 hover:border-white/10 transition-all"
                        aria-label="GitHub"
                    >
                        <Github size={20} />
                    </a>
                {/if}
                {#if profile?.linkedin}
                    <a
                        href={profile.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        class="p-2 rounded-full bg-white/5 border border-white/5 text-gray-400 hover:text-white hover:bg-white/10 hover:border-white/10 transition-all"
                        aria-label="LinkedIn"
                    >
                        <Linkedin size={20} />
                    </a>
                {/if}
                <a
                    href="#"
                    class="p-2 rounded-full bg-white/5 border border-white/5 text-gray-400 hover:text-white hover:bg-white/10 hover:border-white/10 transition-all"
                    aria-label="Twitter"
                >
                    <Twitter size={20} />
                </a>
            </div>
        </div>

        <!-- Col 2: Contact (Green Pill) -->
        <div class="flex flex-col md:items-end md:justify-center space-y-6">
            <div class="text-right hidden md:block">
                <h3 class="text-white font-bold text-lg mb-1">Contact</h3>
                <p class="text-gray-500 text-sm">
                    Have an idea? Let's build it.
                </p>
            </div>

            <button
                onclick={copyToClipboard}
                class="group relative overflow-hidden flex items-center gap-4 pl-2 pr-6 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 hover:bg-emerald-500/20 transition-all cursor-pointer w-full md:w-auto max-w-md"
            >
                <!-- Icon Circle -->
                <div
                    class="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center shrink-0 text-emerald-500 group-hover:scale-110 transition-transform"
                >
                    <Send size={18} />
                </div>

                <!-- Text Content -->
                <div class="flex-1 text-left flex flex-col justify-center">
                    <span
                        class="text-[10px] text-emerald-500 font-black uppercase tracking-widest leading-none mb-1"
                        >Email Me</span
                    >
                    <span
                        class="text-sm font-bold text-white group-hover:text-emerald-400 transition-colors truncate"
                    >
                        {email}
                    </span>
                </div>

                <!-- Copy Action -->
                <div
                    class="w-8 h-8 rounded-full flex items-center justify-center text-emerald-500/50 group-hover:text-emerald-500 group-hover:bg-emerald-500/10 transition-all"
                >
                    {#if copied}
                        <Check size={16} />
                    {:else}
                        <Copy size={16} />
                    {/if}
                </div>

                {#if copied}
                    <span
                        class="absolute top-[-20px] right-4 text-[10px] text-emerald-500 font-bold bg-black px-2 py-0.5 rounded border border-emerald-500 animate-bounce"
                    >
                        Copied!
                    </span>
                {/if}
            </button>
        </div>
    </div>

    <!-- Bottom Bar -->
    <div class="border-t border-white/5 pt-8">
        <div
            class="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-600 font-medium"
        >
            <div>
                &copy; {currentYear}
                {profile?.name || "Moueen Togarvi"}. All rights reserved.
            </div>

            <!-- Terminal Pulse (Global Metadata) -->
            <div
                class="flex items-center gap-6 text-[9px] font-mono text-emerald-400/30 uppercase tracking-[0.2em] select-none"
            >
                <div class="flex items-center gap-2">
                    <span
                        class="w-1 h-1 rounded-full bg-emerald-500 animate-pulse"
                    ></span>
                    <span>Status: Ready_to_deploy</span>
                </div>
                <div class="hidden sm:block">
                    Uptime: {Math.floor((Date.now() / 1000) % 86400)}s
                </div>
                <div class="hidden sm:block">Enc: UTF-8_PROTO</div>
            </div>
        </div>
    </div>
</footer>
