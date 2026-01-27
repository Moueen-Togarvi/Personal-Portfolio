<script lang="ts">
    import { onMount, onDestroy } from "svelte";

    let {
        words = [],
        typingSpeed = 100,
        deletingSpeed = 50,
        pauseDuration = 2000,
        repeat = true,
    } = $props();

    let currentWordIndex = $state(0);
    let currentText = $state("");
    let isDeleting = $state(false);
    let timeoutId: ReturnType<typeof setTimeout>;

    function type() {
        // console.log("Typewriter tick", { currentText, isDeleting, wordIndex: currentWordIndex });
        const fullText = words[currentWordIndex];

        if (isDeleting) {
            currentText = fullText.substring(0, currentText.length - 1);
        } else {
            currentText = fullText.substring(0, currentText.length + 1);
        }

        let delta = isDeleting ? deletingSpeed : typingSpeed;

        if (!isDeleting && currentText === fullText) {
            delta = pauseDuration;
            isDeleting = true;
        } else if (isDeleting && currentText === "") {
            isDeleting = false;
            currentWordIndex = (currentWordIndex + 1) % words.length;
            if (!repeat && currentWordIndex === 0) return;
            delta = 500;
        }

        timeoutId = setTimeout(type, delta);
    }

    onMount(() => {
        console.log("Typewriter mounted with words:", words);
        if (words.length > 0) {
            type();
        } else {
            console.warn("Typewriter: No words provided!");
        }
    });

    onDestroy(() => {
        clearTimeout(timeoutId);
    });
</script>

<span>
    {currentText}
    <span
        class="inline-block w-[2px] h-[0.8em] bg-brand-accent ml-1 animate-pulse align-middle"
    ></span>
</span>

<style>
    @keyframes pulse {
        0%,
        100% {
            opacity: 1;
        }
        50% {
            opacity: 0;
        }
    }
    .animate-pulse {
        animation: pulse 1s infinite step-end;
    }
</style>
