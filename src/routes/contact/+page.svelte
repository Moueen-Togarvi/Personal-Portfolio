<script>
    import { Send, Mail, MapPin, Clock } from "lucide-svelte";

    let formData = {
        name: "",
        email: "",
        subject: "",
        message: "",
    };
</script>

<svelte:head>
    <title>Contact - Moueen Togarvi</title>
    <meta name="description" content="Get in touch with Moueen Togarvi" />
</svelte:head>

<div class="min-h-screen pt-32 pb-24 px-4">
    <div class="max-w-6xl mx-auto">
        <!-- Header -->
        <div class="mb-16 text-center">
            <div
                class="inline-block px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-sm mb-6 text-brand-accent uppercase tracking-wider"
            >
                Get in Touch
            </div>
            <h1
                class="text-5xl md:text-7xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/50"
            >
                Let's Create Something <br />
                <span class="italic font-serif text-brand-accent">Amazing</span>
            </h1>
            <p class="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
                Have a project in mind? I'm currently available for freelance
                work and open to full-time opportunities.
            </p>
        </div>

        <div class="grid lg:grid-cols-3 gap-12">
            <!-- Contact Info -->
            <div class="lg:col-span-1 space-y-6">
                <div
                    class="p-6 rounded-2xl bg-brand-charcoal border border-white/5"
                >
                    <div class="flex items-start gap-4">
                        <div
                            class="p-3 bg-brand-accent/10 rounded-xl text-brand-accent"
                        >
                            <Mail size={24} />
                        </div>
                        <div>
                            <h3 class="font-bold mb-1">Email</h3>
                            <a
                                href="mailto:contact@moueen.dev"
                                class="text-gray-400 hover:text-brand-accent transition-colors"
                            >
                                contact@moueen.dev
                            </a>
                        </div>
                    </div>
                </div>

                <div
                    class="p-6 rounded-2xl bg-brand-charcoal border border-white/5"
                >
                    <div class="flex items-start gap-4">
                        <div
                            class="p-3 bg-purple-500/10 rounded-xl text-purple-400"
                        >
                            <MapPin size={24} />
                        </div>
                        <div>
                            <h3 class="font-bold mb-1">Location</h3>
                            <p class="text-gray-400">
                                Available Worldwide (Remote)
                            </p>
                        </div>
                    </div>
                </div>

                <div
                    class="p-6 rounded-2xl bg-brand-charcoal border border-white/5"
                >
                    <div class="flex items-start gap-4">
                        <div
                            class="p-3 bg-emerald-500/10 rounded-xl text-emerald-400"
                        >
                            <Clock size={24} />
                        </div>
                        <div>
                            <h3 class="font-bold mb-1">Response Time</h3>
                            <p class="text-gray-400">Within 24 hours</p>
                        </div>
                    </div>
                </div>

                <div
                    class="p-6 rounded-2xl bg-gradient-to-br from-brand-accent/10 to-purple-500/10 border border-brand-accent/20"
                >
                    <h3 class="font-bold mb-3">Social Links</h3>
                    <div class="flex gap-4">
                        <a
                            href="https://github.com/Moueen-Togarvi"
                            target="_blank"
                            class="p-2 bg-white/5 rounded-lg hover:bg-white/10 transition-colors"
                        >
                            GitHub
                        </a>
                        <a
                            href="https://linkedin.com"
                            target="_blank"
                            class="p-2 bg-white/5 rounded-lg hover:bg-white/10 transition-colors"
                        >
                            LinkedIn
                        </a>
                        <a
                            href="https://twitter.com"
                            target="_blank"
                            class="p-2 bg-white/5 rounded-lg hover:bg-white/10 transition-colors"
                        >
                            Twitter
                        </a>
                    </div>
                </div>
            </div>

            <!-- Contact Form -->
            <div class="lg:col-span-2">
                <form
                    class="bg-brand-charcoal border border-white/5 rounded-3xl p-8 md:p-12 shadow-2xl space-y-6"
                >
                    <div class="grid md:grid-cols-2 gap-6">
                        <div class="space-y-2">
                            <label
                                for="name"
                                class="text-sm font-medium text-gray-300"
                                >Your Name *</label
                            >
                            <input
                                type="text"
                                id="name"
                                bind:value={formData.name}
                                placeholder="John Doe"
                                required
                                class="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 focus:border-brand-accent focus:ring-1 focus:ring-brand-accent outline-none transition-all placeholder:text-gray-700"
                            />
                        </div>

                        <div class="space-y-2">
                            <label
                                for="email"
                                class="text-sm font-medium text-gray-300"
                                >Email Address *</label
                            >
                            <input
                                type="email"
                                id="email"
                                bind:value={formData.email}
                                placeholder="john@example.com"
                                required
                                class="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 focus:border-brand-accent focus:ring-1 focus:ring-brand-accent outline-none transition-all placeholder:text-gray-700"
                            />
                        </div>
                    </div>

                    <div class="space-y-2">
                        <label
                            for="subject"
                            class="text-sm font-medium text-gray-300"
                            >Subject *</label
                        >
                        <input
                            type="text"
                            id="subject"
                            bind:value={formData.subject}
                            placeholder="Project Inquiry"
                            required
                            class="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 focus:border-brand-accent focus:ring-1 focus:ring-brand-accent outline-none transition-all placeholder:text-gray-700"
                        />
                    </div>

                    <div class="space-y-2">
                        <label
                            for="message"
                            class="text-sm font-medium text-gray-300"
                            >Message *</label
                        >
                        <textarea
                            id="message"
                            rows="6"
                            bind:value={formData.message}
                            placeholder="Tell me about your project..."
                            required
                            class="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 focus:border-brand-accent focus:ring-1 focus:ring-brand-accent outline-none transition-all placeholder:text-gray-700 resize-none"
                        ></textarea>
                    </div>

                    <button
                        type="submit"
                        class="w-full bg-white text-black font-bold py-4 rounded-xl hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 group"
                    >
                        Send Message
                        <Send
                            size={18}
                            class="group-hover:translate-x-1 transition-transform"
                        />
                    </button>

                    <p class="text-xs text-gray-500 text-center">
                        I'll get back to you as soon as possible. Usually within
                        24 hours.
                    </p>
                </form>
            </div>
        </div>
    </div>
</div>
