<script>
    const currentYear = new Date().getFullYear();
</script>

<footer
    class="w-full py-8 mt-20 border-t border-white/5 bg-black/50 backdrop-blur-sm"
>
    <div
        class="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500"
    >
        <div>
            &copy; {currentYear} Moueen Togarvi. All rights reserved.
        </div>
        <div class="flex gap-6">
            <a
                href="https://github.com/Moueen-Togarvi"
                target="_blank"
                rel="noopener noreferrer"
                class="hover:text-white transition-colors">GitHub</a
            >
            <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                class="hover:text-white transition-colors">LinkedIn</a
            >
            <a
                href="mailto:email@example.com"
                class="hover:text-white transition-colors">Email</a
            >
        </div>
    </div>
</footer>
