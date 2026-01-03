import scrollToTop from "./scrollToTop";

// Scroll to element with given id smoothly; if not found within timeout, scroll to top
export default function scrollToIdOrTop(id, { behavior = "smooth", timeout = 800 } = {}) {
    if (typeof window === "undefined") return Promise.resolve();

    if (!id) {
        return scrollToTop({ behavior, timeout });
    }

    return new Promise((resolve) => {
        const start = performance.now();
        let rafId = null;

        const tryFind = () => {
            const el = document.getElementById(id);
            if (el) {
                try {
                    el.scrollIntoView({ behavior, block: "start" });
                } catch (err) {
                    window.scrollTo({ top: el.offsetTop, behavior });
                }
                if (rafId) cancelAnimationFrame(rafId);
                resolve();
                return;
            }

            if (performance.now() - start > timeout) {
                // fallback to top
                scrollToTop({ behavior, timeout: 200 }).then(resolve);
                return;
            }

            rafId = requestAnimationFrame(tryFind);
        };

        tryFind();
    });
}
