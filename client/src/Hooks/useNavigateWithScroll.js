import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import scrollToTop from "../utils/scrollToTop";
import { isExcludedPath } from "../utils/scrollExclusions";

// Hook that returns a navigate function which will smooth-scroll to top BEFORE navigation
// unless the current path is excluded. This keeps the behavior centralized and opt-in
// for buttons that perform navigation (use this hook where a button triggers navigation).
export default function useNavigateWithScroll() {
    const navigate = useNavigate();

    return useCallback(
        async (...args) => {
            const currentPath = typeof window !== "undefined" ? window.location.pathname : "";
            if (!isExcludedPath(currentPath)) {
                // await smooth scroll then navigate
                await scrollToTop();
            }
            navigate(...args);
        },
        [navigate]
    );
}
