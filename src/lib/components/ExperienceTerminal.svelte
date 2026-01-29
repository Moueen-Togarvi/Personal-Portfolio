<script lang="ts">
    import {
        Terminal,
        CornerDownLeft,
        Maximize2,
        Minimize2,
    } from "lucide-svelte";
    import { onMount, tick } from "svelte";

    let { experiences = [] } = $props();

    let command = $state("");
    let inputElement: HTMLInputElement;
    let history = $state([
        { type: "output", content: "Welcome to CV_OS v2.0" },
        {
            type: "output",
            content: "Type 'help' for commands or 'ls' to see roles.",
        },
    ]);
    let isMaximized = $state(false);

    // Auto-scroll to bottom of logs
    let logsContainer: HTMLElement;
    let isTyping = $state(false);

    $effect(() => {
        if (history && logsContainer) {
            tick().then(() => {
                logsContainer.scrollTop = logsContainer.scrollHeight;
            });
        }
    });

    function handleKeyDown(e: KeyboardEvent) {
        if (isTyping) {
            e.preventDefault();
            return;
        }
        if (e.key === "Enter") {
            executeCommand();
        }
    }

    async function typeOutput(text: string) {
        isTyping = true;
        let currentText = "";
        const lines = text.split("\n");

        // Add an empty output entry that we'll update
        const entryIndex = history.length;
        history = [...history, { type: "output", content: "" }];

        for (const line of lines) {
            for (let i = 0; i < line.length; i++) {
                currentText += line[i];
                history[entryIndex].content = currentText;
                await new Promise((r) => setTimeout(r, 2)); // Very fast typing
            }
            currentText += "\n";
            history[entryIndex].content = currentText;
        }
        isTyping = false;
    }

    async function executeCommand() {
        if (!command.trim()) {
            history = [...history, { type: "input", content: "" }];
            command = "";
            return;
        }

        const cmd = command.trim();
        history = [...history, { type: "input", content: cmd }];
        const lowerCmd = cmd.toLowerCase();
        const args = lowerCmd.split(" ");
        const mainCmd = args[0];

        let response = "";

        switch (mainCmd) {
            case "help":
                response =
                    "Available commands:\n  ls        - List experience files\n  cat [id]  - Read experience details\n  whoami    - Display current user\n  clear     - Clear terminal\n  contact   - Get contact info\n  exit      - Close terminal";
                break;
            case "ls":
                if (experiences && experiences.length > 0) {
                    response = experiences
                        .map(
                            (e, i) =>
                                `[FILE]  exp_${i + 1}.md   - ${e.company}`,
                        )
                        .join("\n");
                } else {
                    response = "No experience files found on this system.";
                }
                break;
            case "clear":
                history = [];
                command = "";
                return;
            case "whoami":
                response = "guest@moueen.dev - Full Stack Explorer";
                break;
            case "contact":
                response =
                    "Email: contact@moueen.dev\nGitHub: github.com/Moueen-Togarvi\nLinkedIn: linkedin.com/in/moueentogarvi";
                break;
            case "cat":
                if (args[1]) {
                    const id = parseInt(args[1].replace("exp_", "")) - 1;
                    const exp = experiences[id];
                    if (exp) {
                        const skills = exp.skills || exp.tech || [];
                        response = `
# ${exp.role} @ ${exp.company}
PERIOD: ${exp.period}
TECH:   ${skills.join(", ")}
----------------------------------------
${exp.description || "No description loaded."}`;
                    } else {
                        response = `Error: Experience '${args[1]}' not found. Try 'ls'.`;
                    }
                } else {
                    response = "Usage: cat exp_[number]  (e.g., cat exp_1)";
                }
                break;
            case "exit":
                response = "Connection closed. (Not really, just reload!)";
                break;
            default:
                response = `Command not found: ${mainCmd}. Type 'help' for assistance.`;
        }

        command = "";
        try {
            if (response) {
                await typeOutput(response);
            } else if (mainCmd !== "clear") {
                await typeOutput(
                    `Command '${mainCmd}' completed with no output.`,
                );
            }
        } catch (err) {
            console.error("Terminal Error:", err);
            isTyping = false;
        }
    }

    function focusInput() {
        inputElement?.focus();
    }
</script>

<!-- svelte-ignore a11y_click_events_have_key_events -->
<!-- svelte-ignore a11y_no_static_element_interactions -->
<div
    class="w-full h-full bg-[#050505] flex flex-col overflow-hidden font-mono text-[11px] md:text-xs relative group selection:bg-emerald-500/30 selection:text-white"
    class:rounded-[24px]={!isMaximized}
    class:fixed={isMaximized}
    class:inset-0={isMaximized}
    class:z-50={isMaximized}
    onclick={focusInput}
>
    <!-- Header -->
    <div
        class="flex items-center justify-between px-4 py-2 bg-[#0a0a0a] border-b border-white/5 select-none"
    >
        <div class="flex items-center gap-3">
            <div class="flex gap-1.5">
                <div
                    class="w-2.5 h-2.5 rounded-full bg-red-500/40 border border-red-500/20"
                ></div>
                <div
                    class="w-2.5 h-2.5 rounded-full bg-yellow-500/40 border border-yellow-500/20"
                ></div>
                <div
                    class="w-2.5 h-2.5 rounded-full bg-green-500/40 border border-green-500/20"
                ></div>
            </div>
            <div
                class="flex items-center gap-2 text-[10px] text-gray-500 font-bold tracking-tight"
            >
                <Terminal size={12} class="text-emerald-500/50" />
                <span>TERMINAL_OS_v2.0</span>
            </div>
        </div>
        <div class="flex items-center gap-4">
            <span
                class="text-[10px] text-emerald-500/30 animate-pulse font-bold"
                >● SYSTEM_LIVE</span
            >
            <button
                class="text-gray-500 hover:text-white transition-colors p-1"
                onclick={(e) => {
                    e.stopPropagation();
                    isMaximized = !isMaximized;
                }}
            >
                {#if isMaximized}
                    <Minimize2 size={14} />
                {:else}
                    <Maximize2 size={14} />
                {/if}
            </button>
        </div>
    </div>

    <!-- Terminal Content -->
    <div
        bind:this={logsContainer}
        class="flex-1 p-5 overflow-y-auto space-y-3 scrollbar-hide text-gray-300"
    >
        {#each history as log}
            {#if log.type === "input"}
                <div class="flex gap-2 items-start">
                    <span class="text-emerald-500 font-bold"
                        >guest@portfolio:~$</span
                    >
                    <span class="text-white break-all">{log.content}</span>
                </div>
            {:else}
                <div
                    class="whitespace-pre-wrap text-emerald-400/90 leading-relaxed pl-2 border-l border-emerald-500/10"
                >
                    {log.content}
                </div>
            {/if}
        {/each}

        <!-- Active Input Line -->
        {#if !isTyping}
            <div class="flex gap-2 items-center">
                <span class="text-emerald-500 font-bold"
                    >guest@portfolio:~$</span
                >
                <div class="relative flex-1">
                    <input
                        bind:this={inputElement}
                        bind:value={command}
                        onkeydown={handleKeyDown}
                        type="text"
                        class="w-full bg-transparent border-none outline-none text-white placeholder-emerald-900/50 p-0 focus:ring-0"
                        autocomplete="off"
                        spellcheck="false"
                        placeholder="..."
                    />
                </div>
            </div>
        {/if}
    </div>

    <!-- Scanline Overlay -->
    <div
        class="absolute inset-0 pointer-events-none z-20 opacity-[0.03] overflow-hidden"
    >
        <div
            class="w-full h-full bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]"
        ></div>
    </div>

    <!-- CRT Flicker -->
    <div
        class="absolute inset-0 pointer-events-none z-20 bg-emerald-500/5 animate-terminal-flicker pointer-events-none"
    ></div>
</div>

<style>
    /* Hide scrollbar */
    .scrollbar-hide::-webkit-scrollbar {
        display: none;
    }
    .scrollbar-hide {
        -ms-overflow-style: none;
        scrollbar-width: none;
    }

    @keyframes terminal-flicker {
        0% {
            opacity: 0.01;
        }
        5% {
            opacity: 0.02;
        }
        10% {
            opacity: 0.01;
        }
        15% {
            opacity: 0.03;
        }
        30% {
            opacity: 0.01;
        }
        100% {
            opacity: 0.02;
        }
    }
    .animate-terminal-flicker {
        animation: terminal-flicker 0.15s infinite;
    }

    input::selection {
        background: #10b981;
        color: white;
    }
</style>
