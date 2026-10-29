import type { NextRequest } from "next/server";
import { redirectWithSession, updateSession } from "@/lib/supabase/proxy";

// Next.js 16 "Proxy" (formerly Middleware) runs before every matched request.
// Its jobs here:
// 1. Keep the Supabase session fresh (lib/supabase/proxy.ts).
// 2. Optimistic redirects, so signed-out visitors don't see a protected page
//    flash before being sent to log in.
// It is NOT the security boundary: every protected page and Server Action
// checks the user again on the server (lib/dal/auth.ts).

const PROTECTED_PREFIXES = ["/dashboard", "/gatherings", "/past", "/profile"];
const AUTH_PAGES = ["/login", "/signup"];

function matches(pathname: string, prefixes: string[]) {
  return prefixes.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));
}

export async function proxy(request: NextRequest) {
  const { response, isSignedIn } = await updateSession(request);
  const { pathname, search } = request.nextUrl;

  if (!isSignedIn && matches(pathname, PROTECTED_PREFIXES)) {
    const url = new URL("/login", request.url);
    url.searchParams.set("next", `${pathname}${search}`);
    return redirectWithSession(url, response);
  }

  if (isSignedIn && matches(pathname, AUTH_PAGES)) {
    return redirectWithSession(new URL("/dashboard", request.url), response);
  }

  return response;
}

export const config = {
  // Everything except Next.js internals and static files.
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)",
  ],
};
