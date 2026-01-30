/**
 * @typedef {Object} ScrollOptions
 * @property {number} [start=0] - Scroll position to start animation (0 to 1 relative to element)
 * @property {number} [end=1] - Scroll position to end animation (0 to 1 relative to element)
 * @property {string} [property] - CSS property to update
 * @property {string} [unit='px'] - Unit for the property
 * @property {number} [from=0] - Starting value
 * @property {number} [to=100] - Ending value
 * @property {(progress: number) => void} [onUpdate] - Callback for custom updates
 */

/**
 * @param {HTMLElement} node
 * @param {ScrollOptions} options
 */
export function scrollAnimate(node, options = {}) {
    const {
        start = 0,
        end = 1,
        onUpdate
    } = options;

    const handleScroll = () => {
        const rect = node.getBoundingClientRect();
        const windowHeight = window.innerHeight;

        // Calculate how much of the element is visible
        // 0 when top enters bottom of viewport
        // 1 when bottom leaves top of viewport
        const total = rect.height + windowHeight;
        const current = windowHeight - rect.top;
        let progress = current / total;

        // Clamp to specified range
        progress = Math.max(0, Math.min(1, (progress - start) / (end - start)));

        if (onUpdate) {
            onUpdate(progress);
        } else if (options.property) {
            const value = options.from + (options.to - options.from) * progress;
            node.style.setProperty(options.property, `${value}${options.unit || ''}`);
        }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial call

    return {
        destroy() {
            window.removeEventListener('scroll', handleScroll);
        }
    };
}
