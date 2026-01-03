// Centralized smooth scroll-to-top utility
export default function scrollToTop({ behavior = 'smooth', timeout = 600 } = {}) {
    if (typeof window === 'undefined') return Promise.resolve();

    return new Promise((resolve) => {
        const initial = window.scrollY || window.pageYOffset || 0;
        if (initial === 0) {
            resolve();
            return;
        }

        let resolved = false;
        let rafId = null;
        const start = performance.now();

        const check = () => {
            if (window.scrollY === 0) {
                if (!resolved) {
                    resolved = true;
                    cancelAnimationFrame(rafId);
                    resolve();
                }
                return;
            }

            // Stop waiting after timeout to avoid hanging
            if (performance.now() - start > timeout) {
                if (!resolved) {
                    resolved = true;
                    cancelAnimationFrame(rafId);
                    resolve();
                }
                return;
            }

            rafId = requestAnimationFrame(check);
        };

        // Kick off smooth scroll and start monitoring
        try {
            window.scrollTo({ top: 0, behavior });
        } catch (err) {
            // fallback
            window.scrollTo(0, 0);
            resolve();
            return;
        }

        rafId = requestAnimationFrame(check);
    });
}
