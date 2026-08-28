import { useCallback, useEffect, useState } from "react";

export const KNOWN_ROUTES = ["/", "/about", "/privacy"] as const;

/**
 * Route resolution order:
 * 1. The hash (`#/about`) — works on any static host with zero config.
 * 2. The real pathname (`/about`) — works when the host serves the SPA
 *    shell for unknown paths (e.g. Vercel's rewrite in vercel.json).
 * Unknown paths fall back to "/" instead of rendering nothing.
 */
function currentRoute(): string {
  if (typeof window === "undefined") return "/";
  const hash = window.location.hash.replace(/^#/, "");
  if (hash !== "") return hash;
  return (KNOWN_ROUTES as readonly string[]).includes(window.location.pathname)
    ? window.location.pathname
    : "/";
}

export function useHashRoute(): string {
  const [route, setRoute] = useState<string>(currentRoute);

  useEffect(() => {
    const onRouteChange = () => setRoute(currentRoute());
    window.addEventListener("hashchange", onRouteChange);
    window.addEventListener("popstate", onRouteChange);
    return () => {
      window.removeEventListener("hashchange", onRouteChange);
      window.removeEventListener("popstate", onRouteChange);
    };
  }, []);

  return route;
}

export function useNavigate() {
  return useCallback((to: string) => {
    if (currentRoute() === to) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    window.location.hash = to;
  }, []);
}

export function scrollToSection(id: string): void {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}
