<script lang="ts">
    import { page } from "$app/stores";
</script>

<div
    class="min-h-screen flex flex-col items-center justify-center p-4 bg-black text-white font-sans selection:bg-emerald-500/30"
>
    <div class="max-w-md text-center space-y-6">
        <!-- Glitch Effect Title -->
        <h1
            class="text-7xl md:text-9xl font-black tracking-tighter relative inline-block"
        >
            <span
                class="absolute top-0 left-0 -ml-1 text-red-500 opacity-70 animate-pulse"
                >{$page.status}</span
            >
            <span class="relative z-10">{$page.status}</span>
            <span
                class="absolute top-0 left-0 ml-1 text-blue-500 opacity-70 animate-pulse delay-75"
                >{$page.status}</span
            >
        </h1>

        <div class="space-y-2">
            <h2 class="text-2xl font-bold text-gray-200">
                {$page.status === 404 ? "System Malfunction" : "Critical Error"}
            </h2>
            <p class="text-gray-400">
                {$page.error?.message ||
                    "The requested module could not be loaded."}
            </p>
        </div>

        <div class="pt-8">
            <a
                href="/"
                class="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 hover:border-emerald-500/30 transition-all duration-300 group"
            >
                <div
                    class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"
                ></div>
                <span class="text-sm font-bold tracking-widest uppercase"
                    >Reboot System</span
                >
            </a>
        </div>
    </div>
</div>
