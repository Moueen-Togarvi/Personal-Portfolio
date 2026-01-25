<script lang="ts">
  import { onMount } from "svelte";

  let isScrolled = false;

  onMount(() => {
    const handleScroll = () => {
      isScrolled = window.scrollY > 20;
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  });
</script>

<nav
  class="fixed top-4 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 w-[90%] max-w-4xl"
  class:py-2={isScrolled}
  class:py-4={!isScrolled}
>
  <div
    class="backdrop-blur-md bg-white/5 border border-white/10 rounded-full px-6 py-3 flex items-center justify-between shadow-lg shadow-black/20"
  >
    <a
      href="/"
      class="text-xl font-bold tracking-tighter hover:text-brand-accent transition-colors"
    >
      MT<span class="text-brand-accent">.</span>
    </a>

    <div
      class="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300"
    >
      <a href="/" class="hover:text-white transition-colors">Home</a>
      <a href="/about" class="hover:text-white transition-colors">About</a>
      <a href="/work" class="hover:text-white transition-colors">Work</a>
      <a href="/contact" class="hover:text-white transition-colors">Contact</a>
    </div>

    <div class="flex items-center gap-3">
      <a
        href="/contact"
        class="hidden sm:block px-4 py-1.5 bg-brand-accent/10 text-brand-accent border border-brand-accent/20 rounded-full text-xs hover:bg-brand-accent hover:text-white transition-all"
      >
        Let's Talk
      </a>
    </div>
  </div>
</nav>
