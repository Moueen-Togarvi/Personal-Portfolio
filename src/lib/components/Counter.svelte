<script lang="ts">
    import { onMount } from "svelte";
    import { cubicOut } from "svelte/easing";
    import { tweened } from "svelte/motion";

    let { value = "" } = $props();

    // Parse the value to find the number
    let number = $state(0);
    let prefix = $state("");
    let suffix = $state("");

    // Reactive processing of the value string
    $effect(() => {
        const match = value.toString().match(/(\d+)/);
        if (match) {
            number = parseInt(match[0], 10);
            const index = match.index || 0;
            prefix = value.toString().substring(0, index);
            suffix = value.toString().substring(index + match[0].length);
        } else {
            // Fallback if no number found
            prefix = value.toString();
            number = 0;
            suffix = "";
        }
    });

    const display = tweened(0, {
        duration: 800,
        easing: cubicOut,
    });

    // Animate whenever the target number changes
    // Animate whenever the target number changes
    $effect(() => {
        display.set(number);
    });
</script>

<div class="inline-flex items-center">
    <span>{prefix}</span>
    <!-- Fixed width container could prevent jitter, but inline is safer for now -->
    <span>{Math.floor($display)}</span>
    <span>{suffix}</span>
</div>
