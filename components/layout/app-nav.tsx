"use client";

import { usePathname } from "next/navigation";
import type { Person } from "@/types/gathering";
import { AppNavView } from "./app-nav-view";

/**
 * Highlights the current page. With Cache Components on, usePathname() can
 * suspend on routes whose params aren't known at build time (like a future
 * /gatherings/[id]), so the layout wraps this in <Suspense> with
 * <AppNavView pathname={null} /> as the fallback — same nav, no highlight.
 */
export function AppNav({ user }: { user: Person | null }) {
  return <AppNavView pathname={usePathname()} user={user} />;
}
