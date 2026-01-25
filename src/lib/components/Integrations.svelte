<script>
    import {
        Code,
        Figma,
        Database,
        Layout,
        Box,
        Terminal,
        Globe,
        Cpu,
        Cloud,
        Lock,
        Smartphone,
        Zap,
    } from "lucide-svelte";

    const tools = [
        { icon: Code, name: "VS Code" },
        { icon: Figma, name: "Figma" },
        { icon: Database, name: "PostgreSQL" },
        { icon: Layout, name: "SvelteKit" },
        { icon: Box, name: "Docker" },
        { icon: Terminal, name: "Bash" },
        { icon: Globe, name: "Vercel" },
        { icon: Cpu, name: "AI Models" },
        { icon: Cloud, name: "AWS" },
        { icon: Lock, name: "Auth0" },
        { icon: Smartphone, name: "Mobile" },
        { icon: Zap, name: "Vite" },
    ];
</script>

<section class="py-24 px-4 max-w-5xl mx-auto text-center">
    <div class="mb-16">
        <div
            class="inline-block px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-sm mb-6 text-brand-accent"
        >
            ECOSYSTEM
        </div>
        <h2 class="text-4xl md:text-5xl font-bold mb-6">
            Seamless Integrations
        </h2>
        <p class="text-gray-400 text-lg max-w-2xl mx-auto">
            My workflow integrates with the best tools in the industry to create
            unified, intelligent digital solutions.
        </p>
    </div>

    <div class="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-6">
        {#each tools as tool}
            <div
                class="group flex flex-col items-center justify-center p-6 rounded-2xl bg-brand-charcoal border border-white/5 hover:border-brand-accent/30 hover:bg-white/5 transition-all duration-300 hover:-translate-y-1"
            >
                <div
                    class="mb-4 text-gray-400 group-hover:text-brand-accent transition-colors"
                >
                    <svelte:component
                        this={tool.icon}
                        size={32}
                        strokeWidth={1.5}
                    />
                </div>
                <span
                    class="text-sm font-medium text-gray-500 group-hover:text-white transition-colors"
                >
                    {tool.name}
                </span>
            </div>
        {/each}
    </div>
</section>
