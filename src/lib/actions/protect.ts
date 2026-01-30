

export function protect(node: HTMLElement) {
    const preventDefault = (e: Event) => {
        e.preventDefault();
        return false;
    };

    const handleKeydown = (e: KeyboardEvent) => {
        // Platform agnostic modifier check (Ctrl or Cmd)
        const isCmd = e.ctrlKey || e.metaKey;

        // Prevent:
        // Ctrl+C (Copy), Ctrl+X (Cut), Ctrl+V (Paste)
        // Ctrl+S (Save), Ctrl+P (Print), Ctrl+U (Source)
        // F12 (DevTools), Ctrl+Shift+I (DevTools)
        if (
            (isCmd && ["c", "x", "v", "s", "p", "u", "a"].includes(e.key.toLowerCase())) ||
            e.key === "F12" ||
            (isCmd && e.shiftKey && e.key.toLowerCase() === "i")
        ) {
            e.preventDefault();
            e.stopPropagation();
            return false;
        }
    };

    // 1. Disable Context Menu
    document.addEventListener("contextmenu", preventDefault);

    // 2. Disable Keyboard Shortcuts
    document.addEventListener("keydown", handleKeydown, { capture: true });

    // 3. Disable Dragging (Images/Links)
    document.addEventListener("dragstart", preventDefault);

    // 4. Disable Selection
    document.addEventListener("selectstart", preventDefault);

    // Add protected class to body
    document.body.classList.add("protected-mode");

    return {
        destroy() {
            document.removeEventListener("contextmenu", preventDefault);
            document.removeEventListener("keydown", handleKeydown, { capture: true });
            document.removeEventListener("dragstart", preventDefault);
            document.removeEventListener("selectstart", preventDefault);
            document.body.classList.remove("protected-mode");
        }
    };
}
