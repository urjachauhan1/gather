"use client";

import { useSyncExternalStore } from "react";

const noopSubscribe = () => () => {};

/**
 * Reads a design token (CSS custom property) from :root at runtime, so the
 * styleguide shows the real value from globals.css instead of a copied HEX.
 * Returns "" during server rendering.
 */
export function useCssVar(name: string): string {
  return useSyncExternalStore(
    noopSubscribe,
    () => getComputedStyle(document.documentElement).getPropertyValue(name).trim().toUpperCase(),
    () => "",
  );
}

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

/** True when the visitor's OS asks for reduced motion. Updates live. */
export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const query = window.matchMedia(reducedMotionQuery);
      query.addEventListener("change", onChange);
      return () => query.removeEventListener("change", onChange);
    },
    () => window.matchMedia(reducedMotionQuery).matches,
    () => false,
  );
}
