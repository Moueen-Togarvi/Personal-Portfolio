export function reveal(node, { delay = 0, duration = 800, y = 20, threshold = 0.1 } = {}) {
    // Set initial state
    node.style.opacity = '0';
    node.style.transform = `translateY(${y}px)`;
    node.style.transition = `opacity ${duration}ms cubic-bezier(0.5, 0, 0, 1), transform ${duration}ms cubic-bezier(0.5, 0, 0, 1)`;
    if (delay > 0) {
        node.style.transitionDelay = `${delay}ms`;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                node.style.opacity = '1';
                node.style.transform = 'translateY(0)';
                observer.unobserve(node);
            }
        });
    }, {
        threshold
    });

    observer.observe(node);

    return {
        destroy() {
            observer.disconnect();
        }
    };
}
