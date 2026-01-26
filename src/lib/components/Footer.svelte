<script>
    let { profile = null } = $props();
    const currentYear = new Date().getFullYear();
</script>

<footer
    class="w-full py-8 mt-20 border-t border-white/5 bg-black/50 backdrop-blur-sm"
>
    <div
        class="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500"
    >
        <div>
            &copy; {currentYear}
            {profile?.name || "Moueen Togarvi"}. All rights reserved.
        </div>
        <div class="flex gap-6">
            {#if profile?.github}
                <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    class="hover:text-brand-accent transition-colors">GitHub</a
                >
            {/if}
            {#if profile?.linkedin}
                <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    class="hover:text-brand-accent transition-colors"
                    >LinkedIn</a
                >
            {/if}
            {#if profile?.email}
                <a
                    href="mailto:{profile.email}"
                    class="hover:text-brand-accent transition-colors">Email</a
                >
            {/if}
        </div>
    </div>
</footer>
