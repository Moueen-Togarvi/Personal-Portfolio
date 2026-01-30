/**
 * @typedef {Object} RevealOptions
 * @property {number} [delay=0]
 * @property {number} [duration=1000]
 * @property {number} [x=0]
 * @property {number} [y=20]
 * @property {number} [rotateX=0]
 * @property {number} [rotateY=0]
 * @property {number} [rotateZ=0]
 * @property {number} [scale=1]
 * @property {number} [opacity=0]
 * @property {number} [blur=0]
 * @property {string} [easing='cubic-bezier(0.2, 0.8, 0.2, 1)']
 * @property {number} [threshold=0.1]
 * @property {boolean} [once=true]
 * @property {string} [rootMargin='0px']
 * @property {() => void} [onIntersect]
 */

/**
 * @param {HTMLElement} node
 * @param {RevealOptions} options
 */
export function reveal(node, options = {}) {
    const {
        delay = 0,
        duration = 1000,
        x = 0,
        y = 20,
        rotateX = 0,
        rotateY = 0,
        rotateZ = 0,
        scale = 1,
        opacity = 0,
        blur = 0,
        easing = 'cubic-bezier(0.2, 0.8, 0.2, 1)',
        threshold = 0.1,
        once = true,
        rootMargin = '0px',
        onIntersect
    } = options;

    // Set initial state
    const initialTransform = `
        translate3d(${x}px, ${y}px, 0) 
        rotateX(${rotateX}deg) 
        rotateY(${rotateY}deg) 
        rotateZ(${rotateZ}deg) 
        scale(${scale})
    `;

    node.style.opacity = opacity.toString();
    node.style.transform = initialTransform;
    node.style.filter = blur > 0 ? `blur(${blur}px)` : '';
    node.style.transition = `
        opacity ${duration}ms ${easing}, 
        transform ${duration}ms ${easing}, 
        filter ${duration}ms ${easing}
    `;
    node.style.transitionDelay = `${delay}ms`;
    node.style.willChange = 'transform, opacity, filter';

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                node.style.opacity = '1';
                node.style.transform = 'translate3d(0, 0, 0) rotateX(0) rotateY(0) rotateZ(0) scale(1)';
                node.style.filter = 'blur(0px)';

                if (onIntersect) {
                    onIntersect();
                }

                if (once) {
                    observer.unobserve(node);
                }
            } else if (!once) {
                // Reset for repeat animations
                node.style.opacity = opacity.toString();
                node.style.transform = initialTransform;
                node.style.filter = blur > 0 ? `blur(${blur}px)` : '';
            }
        });
    }, {
        threshold,
        rootMargin
    });

    observer.observe(node);

    return {
        /** @param {Partial<RevealOptions>} newOptions */
        update(newOptions) {
            // Optional: Handle dynamic updates if needed
        },
        destroy() {
            observer.disconnect();
        }
    };
}
