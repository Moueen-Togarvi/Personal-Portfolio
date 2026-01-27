<script lang="ts">
  import { onMount } from "svelte";
  import { fade } from "svelte/transition";
  import { Github, Linkedin, Twitter } from "lucide-svelte";

  let { profile = null, specialties = [] } = $props();

  let isScrolled = $state(false);

  // Rotating Roles
  const roles = $derived(
    specialties.length > 0
      ? specialties.map((s: any) => s.title)
      : [
          profile?.authorRole || "Full Stack Developer",
          "Systems Architect",
          "Backend Specialist",
          "Scalable Apps Expert",
        ],
  );
  let roleIndex = $state(0);

  onMount(() => {
    const handleScroll = () => {
      isScrolled = window.scrollY > 20;
    };
    window.addEventListener("scroll", handleScroll);

    const roleInterval = setInterval(() => {
      roleIndex = (roleIndex + 1) % roles.length;
    }, 2500);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearInterval(roleInterval);
    };
  });
</script>

<nav class="group z-50">
  <!-- Top Left Floating Info (Outside Navbar Pill) -->
  <div class="fixed top-8 left-8 hidden md:block z-50">
    <h1 class="text-white font-bold text-lg tracking-tight">
      {profile?.name || "Moueen Togarvi"}
    </h1>
    <div class="h-6 overflow-hidden relative w-48">
      {#key roleIndex}
        <p
          in:fade={{ duration: 300 }}
          class="text-gray-500 text-sm tracking-wide absolute top-0 left-0 whitespace-nowrap"
        >
          {roles[roleIndex]}
        </p>
      {/key}
    </div>
  </div>

  <!-- Centered Navbar Pill -->
  <div
    class="fixed top-4 left-1/2 -translate-x-1/2 transition-all duration-300 w-[90%] max-w-4xl z-50"
    class:py-2={isScrolled}
    class:py-4={!isScrolled}
  >
    <div
      class="backdrop-blur-xl bg-black/20 border border-white/10 rounded-full px-5 py-2.5 flex items-center justify-between shadow-2xl shadow-black/40"
    >
      <!-- Logo Inside Pill -->
      <a
        href="/"
        class="text-xl font-bold tracking-tighter hover:text-brand-accent transition-colors"
      >
        MT<span class="text-brand-accent">_</span>
      </a>

      <div
        class="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300"
      >
        <a href="/" class="hover:text-white transition-colors">Home</a>
        <a href="/about" class="hover:text-white transition-colors">About</a>
        <a href="/work" class="hover:text-white transition-colors">Work</a>
        <a href="/blog" class="hover:text-white transition-colors">Blog</a>
      </div>

      <div class="flex items-center gap-4">
        {#if profile?.github}
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            class="text-gray-400 hover:text-white hover:scale-110 transition-all"
          >
            <Github class="w-5 h-5" />
          </a>
        {/if}
        {#if profile?.linkedin}
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            class="text-gray-400 hover:text-[#0077b5] hover:scale-110 transition-all"
          >
            <Linkedin class="w-5 h-5" />
          </a>
        {/if}
        {#if profile?.twitter}
          <a
            href={profile.twitter}
            target="_blank"
            rel="noopener noreferrer"
            class="text-gray-400 hover:text-[#1da1f2] hover:scale-110 transition-all"
          >
            <Twitter class="w-5 h-5" />
          </a>
        {/if}

        <div class="h-4 w-[1px] bg-white/10 mx-2 hidden md:block"></div>

        <!-- Location & Time (Now strictly inside Navbar) -->
        <div class="items-center gap-2 hidden md:flex pointer-events-none">
          <div class="relative">
            <span
              class="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-75"
            ></span>
            <span class="relative block w-2 h-2 bg-green-500 rounded-full"
            ></span>
          </div>
          <span
            class="text-[10px] font-bold text-gray-400 tracking-widest font-mono uppercase"
          >
            BWN, PK <span class="text-white/10 mx-0.5">|</span>
            {new Date().toLocaleTimeString("en-US", {
              hour: "2-digit",
              minute: "2-digit",
              hour12: true,
            })}
          </span>
        </div>
      </div>
    </div>
  </div>
</nav>
