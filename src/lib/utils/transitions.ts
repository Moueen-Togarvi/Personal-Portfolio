import { cubicOut, elasticOut, backOut, quadInOut } from 'svelte/easing';

export function scaleFade(node: Element, { duration = 500, delay = 0 }) {
    return {
        duration,
        delay,
        css: (t: number) => {
            const eased = backOut(t);
            const opacity = cubicOut(t);
            return `
                opacity: ${opacity};
                transform: scale(${0.8 + 0.2 * eased}) translateY(${10 * (1 - eased)}px);
                filter: blur(${(1 - opacity) * 5}px);
            `;
        }
    };
}

export function slideFade(node: Element, { duration = 400, delay = 0, x = 20 }) {
    return {
        duration,
        delay,
        css: (t: number) => {
            const eased = elasticOut(t);
            const opacity = cubicOut(t);
            return `
                opacity: ${opacity};
                transform: translateX(${(1 - eased) * x}px);
            `;
        }
    };
}

export function flip3D(node: Element, { duration = 600, delay = 0, direction = 'up' }) {
    return {
        duration,
        delay,
        css: (t: number) => {
            const eased = quadInOut(t);
            const y = direction === 'up' ? 100 : -100;
            const rotate = direction === 'up' ? 45 : -45;

            return `
                opacity: ${t};
                transform: perspective(1000px) rotateX(${rotate * (1 - eased)}deg) translateY(${y * (1 - eased)}%);
                transform-origin: center bottom;
                filter: blur(${(1 - t) * 10}px);
            `;
        }
    };
}
