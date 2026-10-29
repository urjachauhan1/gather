import type { CookieOptionsWithName } from "@supabase/ssr";

export type SupabaseConfig = { url: string; publishableKey: string };

/**
 * Reads the two public Supabase settings from the environment.
 * Returns null when they're missing, so the public pages (landing, demo)
 * keep working before Supabase is configured; auth features then report
 * "not set up" instead of crashing. See .env.example.
 *
 * Both values are safe in the browser: the publishable key only allows what
 * Row Level Security permits. Never put a secret or service_role key here.
 */
export function getSupabaseConfig(): SupabaseConfig | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !publishableKey) return null;
  return { url, publishableKey };
}

/**
 * Options for the auth cookies Supabase writes.
 *
 * @supabase/ssr defaults to httpOnly: false so a browser Supabase client can
 * read the session. Gather never creates a browser client (all auth runs on
 * the server), so we turn httpOnly on: scripts in the page — including any
 * injected by an XSS bug — can't read the session tokens. If a browser client
 * is ever added (e.g. for realtime), this must be revisited.
 */
export const authCookieOptions: CookieOptionsWithName = {
  path: "/",
  sameSite: "lax",
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
};
