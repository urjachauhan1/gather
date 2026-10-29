import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { authCookieOptions, getSupabaseConfig } from "./config";

/**
 * Refreshes the Supabase session for an incoming request (called from proxy.ts).
 *
 * getClaims() checks the access token and, if it has expired, uses the refresh
 * token to get a new one. The new cookies are written to both the request (so
 * the page rendering next sees them) and the response (so the browser stores
 * them), along with the no-cache headers Supabase provides — a response that
 * sets auth cookies must never be cached and served to someone else.
 */
export async function updateSession(request: NextRequest) {
  let response = NextResponse.next({ request });

  const config = getSupabaseConfig();
  if (!config) return { response, isSignedIn: false };

  const supabase = createServerClient(config.url, config.publishableKey, {
    cookieOptions: authCookieOptions,
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet, headers) {
        for (const { name, value } of cookiesToSet) request.cookies.set(name, value);
        response = NextResponse.next({ request });
        for (const { name, value, options } of cookiesToSet) {
          response.cookies.set(name, value, options);
        }
        for (const [key, value] of Object.entries(headers)) response.headers.set(key, value);
      },
    },
  });

  // Verifies the token (see lib/dal/auth.ts) and refreshes it if needed.
  const { data } = await supabase.auth.getClaims();

  return { response, isSignedIn: Boolean(data?.claims) };
}

/** A redirect that keeps any refreshed session cookies and no-cache headers. */
export function redirectWithSession(url: URL, from: NextResponse) {
  const redirect = NextResponse.redirect(url);
  for (const cookie of from.cookies.getAll()) redirect.cookies.set(cookie);
  for (const header of ["cache-control", "expires", "pragma"]) {
    const value = from.headers.get(header);
    if (value) redirect.headers.set(header, value);
  }
  return redirect;
}
