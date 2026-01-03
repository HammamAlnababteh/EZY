// Centralized list and helper for paths that should be excluded from navigation-based scroll-to-top
export const excludedPaths = [
    // Add more paths here to be excluded from scrolling before navigation
    "/about",
    "/about-us",
    "/faq",
];

export function isExcludedPath(pathname) {
    if (!pathname) return false;
    return excludedPaths.some((p) => pathname === p || pathname.startsWith(p + "/"));
}
