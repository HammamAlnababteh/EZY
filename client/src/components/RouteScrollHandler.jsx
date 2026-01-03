import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import scrollToIdOrTop from "../utils/scrollToId";
import scrollToTop from "../utils/scrollToTop";
import { isExcludedPath } from "../utils/scrollExclusions";

export default function RouteScrollHandler() {
    const location = useLocation();

    useEffect(() => {
        const hash = location.hash ? location.hash.replace(/^#/, "") : null;

        if (hash) {
            // Try to scroll to the target element (even if path is excluded)
            scrollToIdOrTop(hash);
            return;
        }

        // No hash -> default behavior: scroll to top unless destination is excluded
        if (!isExcludedPath(location.pathname)) {
            scrollToTop();
        }
    }, [location]);

    return null;
}
