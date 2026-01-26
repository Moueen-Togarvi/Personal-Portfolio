<script lang="ts">
    import { onMount, onDestroy } from "svelte";

    export let words: string[] = [];
    export let typingSpeed = 100;
    export let deletingSpeed = 50;
    export let pauseDuration = 2000;
    export let repeat = true;

    let currentWordIndex = 0;
    let currentText = "";
    let isDeleting = false;
    let timeoutId: number;

    function type() {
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
        if (words.length > 0) {
            type();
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
