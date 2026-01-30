<script lang="ts">
  import { onMount } from "svelte";
  import { page } from "$app/stores";
  import { fade, fly } from "svelte/transition";
  import {
    Github,
    Linkedin,
    Search,
    ArrowRight,
    Command,
    Menu,
    X,
    Home,
    User,
    Briefcase,
    PenTool,
    FileText,
  } from "lucide-svelte";
  import { uiState } from "$lib/state.svelte";

  let { profile = null, specialties = [] } = $props();

  let isScrolled = $state(false);
  let scrollProgress = $state(0);
  let showPalette = $state(false);
  let searchQuery = $state("");
  let showMobileMenu = $state(false);

  // Search Options
  const navigationOptions = $derived([
    { title: "Home", href: "/", icon: Home, keys: "h" },
    { title: "About", href: "/about", icon: User, keys: "a" },
    { title: "Work", href: "/work", icon: Briefcase, keys: "w" },
    { title: "Blog", href: "/blog", icon: PenTool, keys: "b" },
    {
      title: "Resume",
      href: profile?.resume || "/resume.pdf",
      icon: FileText,
      keys: "r",
      external: true,
      download: "Moueen_Togarvi_Resume.pdf",
    },
    {
      title: "GitHub",
      href: profile?.github || "https://github.com",
      icon: Github,
      keys: "g",
      external: true,
    },
    {
      title: "LinkedIn",
      href: profile?.linkedin || "https://linkedin.com",
      icon: Linkedin,
      keys: "l",
      external: true,
    },
    {
      title: "X (Twitter)",
      href: profile?.twitter || "https://x.com",
      icon: X,
      keys: "x",
      external: true,
    },
  ]);

  let filteredOptions = $derived(
    navigationOptions.filter((opt) =>
      opt.title.toLowerCase().includes(searchQuery.toLowerCase()),
    ),
  );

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

  // Optimized scroll handler with debouncing
  let ticking = false;

  function handleScroll() {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        isScrolled = window.scrollY > 50;

        // Calculate scroll progress
        const winScroll =
          document.body.scrollTop || document.documentElement.scrollTop;
        const height =
          document.documentElement.scrollHeight -
          document.documentElement.clientHeight;
        scrollProgress = winScroll / height;

        ticking = false;
      });
      ticking = true;
    }
  }

  onMount(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });

    // Command Palette Keyboard Trigger
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        showPalette = !showPalette;
      }
      if (e.key === "Escape" && showPalette) {
        showPalette = false;
      }
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("keydown", handleKeyDown);

    const roleInterval = setInterval(() => {
      roleIndex = (roleIndex + 1) % roles.length;
    }, 2500);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("keydown", handleKeyDown);
      clearInterval(roleInterval);
    };
  });
</script>

<nav class="group z-50">
  <!-- Scroll Progress Bar -->
  <div class="fixed top-0 left-0 w-full h-[3px] z-[100] pointer-events-none">
    <div
      class="h-full bg-gradient-to-r from-emerald-600 via-emerald-400 to-emerald-600 shadow-[0_0_10px_rgba(16,185,129,0.5)] transition-all duration-150 ease-out"
      style="width: {scrollProgress * 100}%"
    ></div>
  </div>

  <!-- 1. Integrated Navigation Header (Identity + Pill + Utilities) -->
  <div
    class="fixed top-6 left-0 w-full px-4 md:px-10 flex items-center z-50 pointer-events-none h-12"
  >
    <!-- LEFT: Author Identity (Perfectly Centered on H-Axis) -->
    <div
      class="hidden md:flex flex-col justify-center w-80 shrink-0 pointer-events-auto h-full"
    >
      <h1 class="text-white font-bold text-base tracking-tight leading-tight">
        {profile?.name || "Moueen Togarvi"}
      </h1>
      <div class="h-6 overflow-hidden relative w-full">
        {#key roleIndex}
          <p
            in:fade={{ duration: 300 }}
            class="text-gray-500 text-[12px] font-bold tracking-widest absolute top-1/2 -translate-y-1/2 left-0 text-sm whitespace-nowrap uppercase font-medium leading-none"
          >
            {roles[roleIndex]}
          </p>
        {/key}
      </div>
    </div>

    <!-- CENTER: Centered Navbar Pill (Mathematically Centered due to equal w-80 flanking) -->
    <div
      class="flex-grow flex justify-center transition-all duration-300 pointer-events-auto"
      class:scale-95={isScrolled}
    >
      <div
        class="backdrop-blur-xl bg-black/20 border border-white/10 rounded-full px-4 py-2 flex items-center justify-between shadow-2xl shadow-black/40 w-full max-w-xl h-11 transition-all"
        class:rounded-b-none={showMobileMenu}
      >
        <!-- Left Group: Logo -->
        <div class="flex items-center gap-4">
          <!-- Left: Logo -->
          <a
            href="/"
            class="text-lg font-bold tracking-tighter hover:text-brand-accent transition-colors shrink-0"
          >
            MT<span class="text-brand-accent">_</span>
          </a>
        </div>

        <!-- Center: Desktop Links -->
        <div
          class="hidden md:flex items-center gap-5 text-[11px] font-bold text-gray-400 uppercase tracking-[0.15em]"
        >
          <a
            href="/"
            class="transition-all hover:text-emerald-400 {$page.url.pathname ===
            '/'
              ? 'text-white'
              : ''}">Home</a
          >
          <a
            href="/about"
            class="transition-all hover:text-emerald-400 {$page.url.pathname ===
            '/about'
              ? 'text-white'
              : ''}">About</a
          >
          <a
            href="/work"
            class="transition-all hover:text-emerald-400 {$page.url.pathname.startsWith(
              '/work',
            )
              ? 'text-white'
              : ''}">Work</a
          >
          <a
            href="/blog"
            class="transition-all hover:text-emerald-400 {$page.url.pathname.startsWith(
              '/blog',
            )
              ? 'text-white'
              : ''}">Blog</a
          >
        </div>

        <!-- Right: Socials, Time & Mobile Menu -->
        <div class="flex items-center gap-2.5">
          <!-- Social Icons -->
          <div
            class="flex items-center gap-2.5 pr-2.5 border-r border-white/10"
          >
            <!-- Always show Github if available, or fallback -->
            <a
              href={profile?.github || "https://github.com"}
              target="_blank"
              rel="noopener noreferrer"
              class="text-gray-400 hover:text-white transition-all"
            >
              <Github class="w-3.5 h-3.5" />
            </a>

            {#if profile?.linkedin}
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                class="text-gray-400 hover:text-[#0077b5] transition-all"
              >
                <Linkedin class="w-3.5 h-3.5" />
              </a>
            {/if}
            {#if profile?.twitter}
              <a
                href={profile.twitter}
                target="_blank"
                rel="noopener noreferrer"
                class="text-gray-400 hover:text-white transition-all"
                aria-label="X (formerly Twitter)"
              >
                <svg
                  viewBox="0 0 24 24"
                  class="w-3.5 h-3.5"
                  fill="currentColor"
                >
                  <path
                    d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"
                  />
                </svg>
              </a>
            {/if}
          </div>

          <!-- Location & Time (Hidden on Mobile) -->
          <div
            class="hidden sm:flex items-center gap-1.5 px-2 py-1 rounded-full bg-white/5 pointer-events-none whitespace-nowrap h-7"
          >
            <div class="relative">
              <span
                class="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-75"
              ></span>
              <span class="relative block w-1 h-1 bg-green-500 rounded-full"
              ></span>
            </div>
            <span
              class="text-[8px] font-bold text-gray-400 tracking-wider font-mono uppercase"
            >
              PK <span class="text-white/10 mx-0.5">|</span>
              {new Date().toLocaleTimeString("en-US", {
                hour: "2-digit",
                minute: "2-digit",
                hour12: true,
              })}
            </span>
          </div>

          <!-- Mobile Trigger -->
          <button
            onclick={() => (showMobileMenu = !showMobileMenu)}
            class="md:hidden flex items-center gap-2 px-2 h-8 rounded-full bg-white/5 border border-white/10 pointer-events-auto"
          >
            <span
              class="text-[9px] font-black text-gray-400 uppercase tracking-widest"
              >{showMobileMenu ? "CLOSE" : "MENU"}</span
            >
            <!-- Replaced low-level CSS with Lucide Icons -->
            {#if showMobileMenu}
              <X size={14} class="text-white" />
            {:else}
              <Menu size={14} class="text-white" />
            {/if}
          </button>
        </div>

        <!-- 1.1 Mobile Menu Overlay -->
        {#if showMobileMenu}
          <div
            transition:fly={{ y: -10, duration: 400 }}
            class="absolute top-11 left-0 right-0 mx-auto max-w-xl bg-[#0a0a0a] border-x border-b border-white/10 rounded-b-[24px] overflow-hidden pointer-events-auto md:hidden shadow-2xl"
          >
            <div class="flex flex-col p-4 gap-1">
              {#each navigationOptions.slice(0, 4) as opt}
                <a
                  href={opt.href}
                  onclick={() => (showMobileMenu = false)}
                  class="flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 transition-colors group"
                >
                  <span
                    class="text-lg opacity-60 group-hover:opacity-100 group-hover:text-emerald-400 transition-all text-gray-400"
                  >
                    <opt.icon size={20} />
                  </span>
                  <span
                    class="text-xs font-bold text-gray-400 uppercase tracking-widest group-hover:text-white transition-colors"
                    >{opt.title}</span
                  >
                </a>
              {/each}
            </div>
          </div>
        {/if}
      </div>

      <!-- RIGHT: PEEK Toggle (Perfectly Centered on H-Axis) -->
      <div
        class="hidden lg:flex items-center justify-end w-80 shrink-0 pointer-events-auto h-full"
      >
        <button
          onclick={() => (uiState.sourcePeekActive = !uiState.sourcePeekActive)}
          class="flex items-center gap-2 px-4 py-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/5 backdrop-blur-sm transition-all hover:bg-emerald-500/10 active:scale-95 h-10 shadow-lg shadow-emerald-500/5 group"
        >
          <span class="relative flex h-1.5 w-1.5">
            <span
              class="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 {uiState.sourcePeekActive
                ? 'animate-ping'
                : ''}"
            ></span>
            <span
              class="relative inline-flex rounded-full h-1.5 w-1.5 {uiState.sourcePeekActive
                ? 'bg-emerald-500'
                : 'bg-emerald-500/30'}"
            ></span>
          </span>
          <span
            class="text-[8px] font-mono text-emerald-400/60 uppercase tracking-widest group-hover:text-emerald-400 transition-colors"
          >
            PEEK: {uiState.sourcePeekActive ? "ON" : "OFF"}
          </span>
        </button>
      </div>
    </div>

    <!-- 4. Command Palette Overlay -->
    {#if showPalette}
      <!-- svelte-ignore a11y_click_events_have_key_events -->
      <!-- svelte-ignore a11y_no_static_element_interactions -->
      <div
        class="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-start justify-center pt-[15vh] p-4"
        onclick={() => (showPalette = false)}
        transition:fade={{ duration: 200 }}
      >
        <div
          class="w-full max-w-xl bg-[#121212] border border-white/10 rounded-2xl shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden"
          onclick={(e) => e.stopPropagation()}
          transition:fly={{ y: -20, duration: 300 }}
        >
          <!-- Search Input -->
          <div class="p-4 border-b border-white/5 flex items-center gap-4">
            <Search class="w-5 h-5 text-emerald-500" />
            <input
              type="text"
              bind:value={searchQuery}
              placeholder="Search for pages..."
              class="w-full bg-transparent border-none outline-none text-lg text-white placeholder-gray-600 focus:ring-0"
              autofocus
            />
            <div
              class="px-2 py-1 rounded bg-white/5 border border-white/10 text-[10px] text-gray-500 font-mono"
            >
              ESC
            </div>
          </div>

          <!-- Results -->
          <div class="max-h-[60vh] overflow-y-auto p-2 custom-scrollbar">
            {#if filteredOptions.length > 0}
              <div
                class="px-3 py-2 text-[10px] font-bold text-gray-500 uppercase tracking-widest"
              >
                Navigation
              </div>
              {#each filteredOptions as option}
                <a
                  href={option.href}
                  target={option.external ? "_blank" : "_self"}
                  download={option.download}
                  onclick={() => (showPalette = false)}
                  class="group w-full flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-all text-left"
                >
                  <div class="flex items-center gap-3">
                    <span
                      class="text-xl text-gray-500 group-hover:text-emerald-400 transition-all"
                    >
                      <option.icon size={20} />
                    </span>
                    <span
                      class="text-sm font-medium text-gray-300 group-hover:text-white"
                      >{option.title}</span
                    >
                  </div>
                  <div
                    class="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <span class="text-[10px] font-mono text-gray-600">GOTO</span
                    >
                    <ArrowRight class="w-3.5 h-3.5 text-emerald-500" />
                  </div>
                </a>
              {/each}
            {:else}
              <div class="p-8 text-center flex flex-col items-center gap-3">
                <span class="text-3xl">🏜️</span>
                <p class="text-sm text-gray-500">
                  No results found for "{searchQuery}"
                </p>
              </div>
            {/if}
          </div>

          <!-- Footer -->
          <div
            class="p-4 bg-black/20 border-t border-white/5 flex items-center justify-between"
          >
            <div class="flex gap-4">
              <div class="flex items-center gap-1.5 text-[10px] text-gray-500">
                <kbd
                  class="px-1.5 py-0.5 rounded bg-white/5 border border-white/10 font-mono"
                  >↑↓</kbd
                >
                <span>Navigate</span>
              </div>
              <div class="flex items-center gap-1.5 text-[10px] text-gray-500">
                <kbd
                  class="px-1.5 py-0.5 rounded bg-white/5 border border-white/10 font-mono"
                  >ENTER</kbd
                >
                <span>Select</span>
              </div>
            </div>
            <div class="text-[10px] text-emerald-500/50 font-mono italic">
              Moueen OS v1.0
            </div>
          </div>
        </div>
      </div>
    {/if}
  </div>
</nav>

<style>
  .custom-scrollbar::-webkit-scrollbar {
    width: 4px;
  }
  .custom-scrollbar::-webkit-scrollbar-track {
    background: transparent;
  }
  .custom-scrollbar::-webkit-scrollbar-thumb {
    background: rgba(255, 255, 255, 0.05);
    border-radius: 10px;
  }
</style>
