<script lang="ts">
    import { Activity, HelpCircle, Keyboard } from "lucide-svelte";
    import { tick } from "svelte";

    let { experiences = [], skills = [] } = $props();

    let command = $state("");
    let inputElement: HTMLInputElement;
    type HistoryEntry = {
        type: "input" | "output" | "tech";
        content?: string;
        skills?: any[];
    };

    let history = $state<HistoryEntry[]>([
        { type: "output", content: "CV_OS BOOT SEQUENCE COMPLETE..." },
        {
            type: "output",
            content: "Welcome, user. Type 'help' to begin.",
        },
    ]);
    let logsContainer: HTMLElement;
    let isTyping = $state(false);
    let isInputFocused = $state(false);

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

        const entryIndex = history.length;
        history = [...history, { type: "output", content: "" }];

        for (const line of lines) {
            for (let i = 0; i < line.length; i++) {
                currentText += line[i];
                history[entryIndex].content = currentText;
                await new Promise((r) => setTimeout(r, 2));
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
                    "moueen togarvi // bwn, pk\n-------------------------------------\nsystem_commands:\n  ls    - experience\n  cat   - view log\n  who   - identity\n  tech  - stack\n  mail  - contact\n  clear - reset";
                break;
            case "ls":
                if (experiences && experiences.length > 0) {
                    response = experiences
                        .map(
                            (e, i) =>
                                `[0${i + 1}]  EXP_${i + 1}.LOG --- ${e.company}`,
                        )
                        .join("\n");
                } else {
                    response = "No data logs found.";
                }
                break;
            case "clear":
                history = [];
                command = "";
                return;
            case "tech":
            case "stack":
                response = "ACCESSING_TECH_VAULT...";
                break;
            case "who":
                response =
                    "name: Moueen Togarvi // address: Bahawalnagar,Punjab, Pakistan // rank: Web Developer";
                break;
            case "mail":
                response =
                    "DISPATCHING COMMS:\nEmail: moueenuddintogarvi41@gmail.com\nGitHub: /Moueen-Togarvi\nLinkedIn: /in/moueentogarvi";
                break;
            case "cat":
                if (args[1]) {
                    const id =
                        parseInt(
                            args[1].replace("exp_", "").replace("EXP_", ""),
                        ) - 1;
                    const exp = experiences[id];
                    if (exp) {
                        const skills = exp.skills || exp.tech || [];
                        response = `
>> DATA_LOAD [${exp.company}]
>> ROLE: ${exp.role}
>> PERIOD: ${exp.period}
>> TOOLS: ${skills.join(", ")}
>> -------------------------------------
${exp.description || "NO_DESC_AVAIL"}`;
                    } else {
                        response = `FAIL: Log '${args[1]}' restricted or not found.`;
                    }
                } else {
                    response = "Usage: cat EXP_[NUMBER]";
                }
                break;
            default:
                response = `ERROR: '${mainCmd}' NOT_RECOGNIZED.`;
        }

        command = "";
        try {
            if (response === "ACCESSING_TECH_VAULT...") {
                history = [
                    ...history,
                    { type: "output", content: response },
                    { type: "tech", skills: skills },
                ];
                return;
            }
            if (response) {
                await typeOutput(response);
            }
        } catch (err) {
            isTyping = false;
        }
    }

    function focusInput() {
        inputElement?.focus();
        isInputFocused = true;
    }

    /* Ghost Command Typewriter Logic */
    const suggestedCommands = ["ls", "who", "tech", "mail", "clear"];
    let ghostText = $state("");
    let currentGhostIndex = 0;
    let isDeleting = false;
    let typeSpeed = 150;

    $effect(() => {
        let timer: any;
        const tick = () => {
            const currentFullText = suggestedCommands[currentGhostIndex];

            if (isDeleting) {
                ghostText = currentFullText.substring(0, ghostText.length - 1);
                typeSpeed = 100;
            } else {
                ghostText = currentFullText.substring(0, ghostText.length + 1);
                typeSpeed = 200;
            }

            if (!isDeleting && ghostText === currentFullText) {
                isDeleting = true;
                typeSpeed = 2000; // Pause at end
            } else if (isDeleting && ghostText === "") {
                isDeleting = false;
                currentGhostIndex =
                    (currentGhostIndex + 1) % suggestedCommands.length;
                typeSpeed = 500; // Pause before next
            }

            timer = setTimeout(tick, typeSpeed);
        };

        timer = setTimeout(tick, typeSpeed);
        return () => clearTimeout(timer);
    });
</script>

<div
    class="flex flex-col gap-6 h-full font-mono text-xs overflow-visible pt-10"
>
    <!-- 1. Minimalistic Input Card with Hint -->
    <div class="relative group">
        {#if !isInputFocused && !command}
            <div
                class="absolute -top-12 left-1/2 -translate-x-1/2 z-50 pointer-events-none animate-[float_3s_infinite_ease-in-out]"
            >
                <div
                    class="bg-emerald-500/10 backdrop-blur-md border border-emerald-500/30 rounded-full px-4 py-1.5 text-[10px] text-emerald-500 font-black tracking-widest whitespace-nowrap shadow-[0_0_20px_rgba(16,185,129,0.2)]"
                >
                    REVEAL_MY_JOURNEY_>>
                    <div
                        class="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-[#0a0a0a] border-r border-b border-emerald-500/30 rotate-45"
                    ></div>
                </div>
            </div>
        {/if}

        <!-- svelte-ignore a11y_click_events_have_key_events -->
        <!-- svelte-ignore a11y_no_static_element_interactions -->
        <div
            class="bg-[#0a0a0a] border border-white/5 rounded-2xl p-4 flex items-center gap-4 transition-all duration-300 hover:border-emerald-500/20 shadow-xl cursor-text relative overflow-hidden"
            onclick={focusInput}
        >
            <div
                class="flex items-center gap-2 px-2 py-1 rounded bg-emerald-500/10 border border-emerald-500/20 text-[10px] text-emerald-500 font-bold tracking-tighter uppercase relative z-10"
            >
                <Keyboard size={12} class="animate-pulse" />
                <span>COMMAND_INPUT</span>
            </div>

            <div class="flex-1 flex items-center gap-2 relative">
                <span class="text-emerald-500 font-bold">$</span>
                <input
                    bind:this={inputElement}
                    bind:value={command}
                    onkeydown={handleKeyDown}
                    onfocus={() => (isInputFocused = true)}
                    onblur={() => (isInputFocused = false)}
                    type="text"
                    class="w-full bg-transparent border-none outline-none text-white p-0 focus:ring-0 relative z-10"
                    autocomplete="off"
                    spellcheck="false"
                />

                {#if !isInputFocused && !command}
                    <div
                        class="absolute left-[13px] pointer-events-none text-emerald-500/30 flex items-center"
                    >
                        {ghostText}
                        <div
                            class="w-2 h-4 bg-emerald-500/40 ml-0.5 animate-pulse"
                        ></div>
                    </div>
                {/if}

                {#if !isInputFocused && !command}
                    <!-- Animated Connection Line for Input Hint -->
                    <svg
                        class="absolute -top-12 left-1/2 -translate-x-1/2 w-[150px] h-[50px] pointer-events-none overflow-visible z-0"
                    >
                        <!-- Main Path (Permanent Soft Pulse) -->
                        <path
                            d="M 75 -2 C 75 15, 20 15, 10 42"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="1"
                            class="text-emerald-500/10"
                            stroke-dasharray="2 2"
                        />
                        <!-- Animated Draw Path -->
                        <path
                            d="M 75 -2 C 75 15, 20 15, 10 42"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="1.5"
                            class="text-emerald-500/40 animate-[draw_4s_infinite]"
                            stroke-dasharray="4 4"
                        />
                        <circle
                            cx="75"
                            cy="-2"
                            r="3"
                            class="fill-emerald-500/40 animate-pulse"
                        />
                        <circle
                            cx="75"
                            cy="-2"
                            r="6"
                            class="stroke-emerald-500/20 fill-none animate-ping"
                        />
                    </svg>
                {/if}
            </div>

            <div
                class="hidden md:flex items-center gap-3 text-[10px] text-gray-600 font-bold relative z-10"
            >
                <span class="animate-pulse flex items-center gap-1">
                    <Activity size={10} /> LIVE_SYNC
                </span>
                <span class="text-emerald-500/40">●</span>
            </div>

            <div
                class="absolute inset-0 bg-emerald-500/5 opacity-0 group-focus-within:opacity-100 transition-opacity duration-500 pointer-events-none"
            ></div>
        </div>
    </div>

    <!-- 2. Detailed Output Card with Help Hint -->
    <div
        class="flex-1 bg-[#050505] border border-white/5 rounded-[32px] overflow-hidden relative flex flex-col shadow-2xl group/output"
    >
        <!-- Decoration -->
        <div
            class="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent"
        ></div>

        <div
            class="flex items-center justify-between px-6 py-3 bg-[#080808] border-b border-white/5"
        >
            <div class="flex items-center gap-2">
                <div
                    class="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]"
                ></div>
                <span
                    class="text-[10px] text-gray-500 font-black uppercase tracking-widest"
                    >Console_Output</span
                >
            </div>
            <div
                class="flex gap-1.5 opacity-30 group-hover/output:opacity-100 transition-opacity"
            >
                <div class="w-1.5 h-1.5 rounded-full bg-white/10"></div>
                <div class="w-1.5 h-1.5 rounded-full bg-white/10"></div>
            </div>
        </div>

        <div
            bind:this={logsContainer}
            class="flex-1 p-6 overflow-y-auto space-y-4 scrollbar-hide relative"
        >
            {#each history as log}
                {#if log.type === "input"}
                    <div class="flex gap-3 items-start opacity-50">
                        <span class="text-emerald-500 font-bold">»</span>
                        <span class="text-gray-400 break-all"
                            >{log.content}</span
                        >
                    </div>
                {:else if log.type === "tech"}
                    <div
                        class="grid grid-cols-2 sm:grid-cols-4 gap-3 py-4 px-4 border-l-2 border-emerald-500/10 bg-emerald-500/[0.02] rounded-r-xl"
                    >
                        {#each log.skills as skill}
                            <div class="flex items-center gap-2 group/skill">
                                <div
                                    class="w-6 h-6 rounded bg-black border border-white/5 flex items-center justify-center group-hover/skill:border-emerald-500/30 transition-colors"
                                >
                                    <img
                                        src={skill.icon}
                                        alt={skill.name}
                                        class="w-4 h-4 object-contain"
                                    />
                                </div>
                                <span
                                    class="text-[9px] text-gray-400 group-hover/skill:text-emerald-400 transition-colors"
                                    >{skill.name}</span
                                >
                            </div>
                        {/each}
                    </div>
                {:else}
                    <div
                        class="whitespace-pre-wrap text-emerald-400/90 leading-relaxed pl-4 border-l-2 border-emerald-500/20"
                    >
                        {log.content}
                    </div>
                {/if}
            {/each}

            {#if isTyping}
                <div class="w-2 h-4 bg-emerald-500 animate-pulse ml-4"></div>
            {/if}

            <!-- Persistent Help Guide Overlay with Hint -->
            <div
                class="sticky bottom-0 right-0 pointer-events-none mt-8 flex flex-col items-end gap-3 pr-2 pb-2"
            >
                {#if !isInputFocused && !command && history.length < 5}
                    <div class="relative">
                        <!-- Animated Connection Line for Help Hint -->
                        <svg
                            class="absolute -top-10 right-4 w-10 h-10 pointer-events-none overflow-visible"
                        >
                            <path
                                d="M 0 0 C 20 5, 10 25, 0 35"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="1.5"
                                class="text-emerald-500/20 animate-[draw_2s_infinite]"
                                stroke-dasharray="4 4"
                            />
                        </svg>

                        <div class="animate-[float_2.5s_infinite_ease-in-out]">
                            <div
                                class="bg-emerald-500/10 backdrop-blur-md border border-emerald-500/30 rounded-lg px-3 py-1 text-[9px] text-emerald-500/80 font-bold shadow-xl border-dashed"
                            >
                                SYSTEM_GUIDE_>>
                            </div>
                        </div>
                    </div>
                {/if}

                <div
                    class="bg-black/95 backdrop-blur-md border border-emerald-500/30 rounded-lg p-3 text-[9px] text-emerald-500/70 uppercase tracking-widest flex flex-col gap-2 shadow-[0_0_20px_rgba(16,185,129,0.15)] relative overflow-hidden group/guide animate-[reveal-hardware_0.5s_ease-out]"
                >
                    <div
                        class="absolute inset-0 bg-emerald-500/5 animate-[pulse-glow_4s_infinite] pointer-events-none"
                    ></div>

                    <div
                        class="flex items-center gap-2 border-b border-emerald-500/10 pb-1.5 mb-0.5 relative z-10"
                    >
                        <div class="relative">
                            <HelpCircle
                                size={12}
                                class="text-emerald-500 animate-bounce-subtle"
                            />
                            <div
                                class="absolute inset-x-0 bottom-0 h-[2px] bg-emerald-500/30 blur-[2px]"
                            ></div>
                        </div>
                        <span
                            class="font-black text-emerald-500/90 tracking-tighter"
                            >Command_Index</span
                        >
                    </div>

                    <div
                        class="grid grid-cols-3 gap-x-2 gap-y-1 relative z-10 opacity-80"
                    >
                        <span class="text-emerald-400 font-bold lowercase"
                            >ls</span
                        >
                        <span class="text-emerald-400 font-bold lowercase"
                            >who</span
                        >
                        <span class="text-emerald-400 font-bold lowercase"
                            >tech</span
                        >
                        <span class="text-emerald-400 font-bold lowercase"
                            >mail</span
                        >
                        <span class="text-emerald-400 font-bold lowercase"
                            >cat</span
                        >
                        <span class="text-emerald-400 font-bold lowercase"
                            >clear</span
                        >
                    </div>

                    <!-- Personal Branding in Help Section -->
                    <div
                        class="mt-1 pt-1.5 border-t border-emerald-500/10 text-[7px] text-emerald-500/40 font-mono relative z-10 uppercase"
                    >
                        owner: moueen_t // loc: karachi_pk
                    </div>
                </div>
            </div>
        </div>

        <!-- Scanline & CRT Effect -->
        <div
            class="absolute inset-0 pointer-events-none z-10 opacity-[0.05] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]"
        ></div>
        <div
            class="absolute inset-0 pointer-events-none z-10 bg-emerald-500/5 animate-terminal-flicker"
        ></div>
    </div>
</div>

<style>
    .scrollbar-hide::-webkit-scrollbar {
        display: none;
    }
    .scrollbar-hide {
        -ms-overflow-style: none;
        scrollbar-width: none;
    }

    @keyframes terminal-flicker {
        0%,
        100% {
            opacity: 0.02;
        }
        50% {
            opacity: 0.04;
        }
    }

    @keyframes reveal-hardware {
        0% {
            transform: scale(0.95) translateY(10px);
            opacity: 0;
            filter: blur(10px);
        }
        100% {
            transform: scale(1) translateY(0);
            opacity: 1;
            filter: blur(0);
        }
    }
    .animate-terminal-flicker {
        animation: terminal-flicker 0.15s infinite;
    }

    @keyframes bounce-subtle {
        0%,
        100% {
            transform: translateY(0);
        }
        50% {
            transform: translateY(-3px);
        }
    }
    .animate-bounce-subtle {
        animation: bounce-subtle 2s ease-in-out infinite;
    }

    @keyframes float {
        0%,
        100% {
            transform: translate(-50%, 0);
        }
        50% {
            transform: translate(-50%, -5px);
        }
    }

    @keyframes blink {
        0%,
        100% {
            opacity: 0;
        }
        50% {
            opacity: 1;
        }
    }

    @keyframes pulse-glow {
        0%,
        100% {
            opacity: 0.05;
        }
        50% {
            opacity: 0.2;
        }
    }

    @keyframes draw {
        0% {
            stroke-dashoffset: 100;
            opacity: 0;
        }
        50% {
            stroke-dashoffset: 0;
            opacity: 1;
        }
        100% {
            stroke-dashoffset: -100;
            opacity: 0;
        }
    }

    /* For Chrome selection sync */
    input::selection {
        background: #10b981;
        color: white;
    }
</style>
