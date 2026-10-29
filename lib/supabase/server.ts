import "server-only";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { connection } from "next/server";
import { authCookieOptions, getSupabaseConfig } from "./config";

/**
 * A Supabase client for Server Components, Server Actions, and Route Handlers.
 * Create one per request (it reads that request's cookies) — never share it.
 * Returns null if Supabase isn't configured yet.
 */
export async function createSupabaseServerClient() {
  // Wait for the real request before touching the session. Two reasons:
  // - With partial prefetching, Next.js does "runtime prerenders" in which
  //   cookies() already resolves. Verifying a session there fails, because
  //   checking a token's expiry reads the clock (Date.now()), which prerenders
  //   may not do. An auth check is inherently request-time, so it waits here.
  // - Without Supabase keys, the build would otherwise see "no user" while
  //   prerendering and bake a permanent redirect into protected pages.
  // Callers render inside <Suspense> (or a loading.tsx), so only their part
  // of the page streams in; everything else stays prerendered.
  await connection();
  const cookieStore = await cookies();

  const config = getSupabaseConfig();
  if (!config) return null;

  return createServerClient(config.url, config.publishableKey, {
    cookieOptions: authCookieOptions,
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          for (const { name, value, options } of cookiesToSet) {
            cookieStore.set(name, value, options);
          }
        } catch {
          // Server Components can't write cookies. That's fine: proxy.ts
          // refreshes the session before every request reaches them.
        }
      },
    },
  });
}
