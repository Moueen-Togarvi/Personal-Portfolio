<script lang="ts">
    import { reveal } from "$lib/actions/reveal";

    let { margin = "my-24", delay = 0 } = $props();
</script>

<!-- Section Separator with Continuous Light Animation -->
<div
    use:reveal={{ delay }}
    class={`relative h-[2px] w-full overflow-hidden group/sep ${margin}`}
    role="separator"
>
    <!-- Base Subtle Line -->
    <div class="absolute inset-0 separator-base"></div>
    <!-- Moving Continuous Light Shimmer (Green/Emerald) -->
    <div class="absolute inset-0 shimmer-line animate-shimmer-fast"></div>
</div>

<style>
    .separator-base {
        background: linear-gradient(
            to right,
            transparent,
            rgba(255, 255, 255, 0.05),
            transparent
        );
    }

    .shimmer-line {
        background: linear-gradient(
            to right,
            transparent,
            rgba(16, 185, 129, 0) 0%,
            rgba(16, 185, 129, 0.6) 45%,
            rgba(255, 255, 255, 0.8) 50%,
            rgba(16, 185, 129, 0.6) 55%,
            rgba(16, 185, 129, 0) 100%
        );
        width: 40%; /* Wider shimmer for better visibility */
        opacity: 0.7;
        transition: opacity 0.5s;
    }

    .group\/sep:hover .shimmer-line {
        opacity: 1;
    }

    @keyframes shimmer-fast {
        0% {
            transform: translateX(-150%);
        }
        100% {
            transform: translateX(250%);
        }
    }
    .animate-shimmer-fast {
        animation: shimmer-fast 3s linear infinite;
    }
</style>
