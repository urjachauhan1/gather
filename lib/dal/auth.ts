import "server-only";
import { redirect } from "next/navigation";
import { cache } from "react";
import type { CoverTone } from "@/components/ui/card";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { avatarColorFor } from "@/lib/utils/avatar-color";

export type CurrentUser = {
  id: string;
  email: string;
  displayName: string;
  color: CoverTone;
};

/**
 * The signed-in user, or null. This is the one place the app decides who is
 * signed in, so every protected page and Server Action goes through it.
 *
 * It uses getClaims(), never getSession(): anyone can forge a cookie, and
 * getSession() only reads it. getClaims() verifies the access token —
 * locally against the project's public signing keys when the project uses
 * asymmetric JWT keys (the default for new projects), or by asking the
 * Supabase Auth server when it uses a legacy shared secret. Either way an
 * invalid or expired token returns no user.
 *
 * React's cache() means repeated calls within one request verify only once.
 */
export const getCurrentUser = cache(async (): Promise<CurrentUser | null> => {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return null;

  const { data, error } = await supabase.auth.getClaims();
  if (error || !data?.claims) return null;

  const { sub, email, user_metadata: metadata } = data.claims;
  if (!sub || !email) return null;

  const displayName =
    typeof metadata?.display_name === "string" && metadata.display_name.trim()
      ? metadata.display_name.trim()
      : email.split("@")[0];

  return { id: sub, email, displayName, color: avatarColorFor(sub) };
});

/**
 * For protected pages: the signed-in user, or a redirect to log in that
 * brings them back to `returnTo` afterwards. proxy.ts already redirects
 * signed-out visitors, but that's only an optimistic check — this is the
 * real one, run on the server for every protected render.
 */
export async function requireUser(returnTo: string): Promise<CurrentUser> {
  const user = await getCurrentUser();
  if (!user) redirect(`/login?next=${encodeURIComponent(returnTo)}`);
  return user;
}
