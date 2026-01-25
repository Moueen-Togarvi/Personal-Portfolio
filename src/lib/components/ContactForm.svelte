<script>
    import { Send } from "lucide-svelte";
</script>

<section
    id="contact"
    class="py-24 px-4 max-w-4xl mx-auto text-center relative overflow-hidden"
>
    <!-- Background Glow -->
    <div
        class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-accent/5 rounded-full blur-[100px] pointer-events-none"
    ></div>

    <h2 class="text-4xl md:text-5xl font-bold mb-6 relative z-10">
        Let's work together.
    </h2>
    <p class="text-gray-400 mb-12 text-lg max-w-2xl mx-auto relative z-10">
        Have a project in mind? I'm currently available for freelance work and
        open to full-time opportunities.
    </p>

    <form
        class="bg-brand-charcoal border border-white/5 rounded-3xl p-8 shadow-2xl relative z-10 text-left space-y-6"
    >
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div class="space-y-2">
                <label for="name" class="text-sm font-medium text-gray-300"
                    >Name</label
                >
                <input
                    type="text"
                    id="name"
                    placeholder="John Doe"
                    class="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 focus:border-brand-accent focus:ring-1 focus:ring-brand-accent outline-none transition-all placeholder:text-gray-700"
                />
            </div>
            <div class="space-y-2">
                <label for="email" class="text-sm font-medium text-gray-300"
                    >Email</label
                >
                <input
                    type="email"
                    id="email"
                    placeholder="john@example.com"
                    class="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 focus:border-brand-accent focus:ring-1 focus:ring-brand-accent outline-none transition-all placeholder:text-gray-700"
                />
            </div>
        </div>

        <div class="space-y-2">
            <label for="message" class="text-sm font-medium text-gray-300"
                >Message</label
            >
            <textarea
                id="message"
                rows="4"
                placeholder="Tell me about your project..."
                class="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 focus:border-brand-accent focus:ring-1 focus:ring-brand-accent outline-none transition-all placeholder:text-gray-700"
            ></textarea>
        </div>

        <button
            type="button"
            class="w-full bg-white text-black font-bold py-4 rounded-xl hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
        >
            Send Message
            <Send size={18} />
        </button>
    </form>
</section>
