import type { EmailOtpType } from "@supabase/supabase-js";
import { redirect } from "next/navigation";
import type { NextRequest } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { safeNextPath } from "@/lib/utils/safe-next-path";

// Only the email-confirmation link is handled in Milestone 2.
const ALLOWED_TYPES: EmailOtpType[] = ["email", "signup"];

/**
 * Where the "Confirm your signup" email sends people. Two link styles work:
 *
 * 1. Supabase's default email (no custom SMTP needed) — what Gather uses now.
 *    The link opens Supabase, which confirms the address and redirects here
 *    with a one-time `?code=`. Because the server client uses the PKCE flow,
 *    sign-up stored a secret "code verifier" in an HttpOnly cookie; we swap
 *    code + verifier for a session. The code alone is useless to anyone who
 *    intercepts it, which is the point of PKCE. Catch: the verifier cookie only
 *    exists in the browser that signed up, so opening the link elsewhere
 *    confirms the email but can't sign that browser in (see "session" below).
 *
 * 2. A custom template link (`?token_hash=…&type=email`), if custom SMTP and
 *    templates are set up later. Verified directly with verifyOtp().
 *
 * Any failure goes to the login page with a friendly message, never an error.
 */
export async function GET(request: NextRequest) {
  const { searchParams, origin } = request.nextUrl;
  const next = safeNextPath(searchParams.get("next"), { origin });
  const code = searchParams.get("code");
  const tokenHash = searchParams.get("token_hash");
  const type = searchParams.get("type") as EmailOtpType | null;

  const supabase = await createSupabaseServerClient();
  if (!supabase) redirect("/login?error=link");

  if (code) {
    // Supabase adds sb_flow_id only when its experimental per-flow redirects
    // are on; without it, the library uses the most recent sign-up's verifier.
    const flowId = searchParams.get("sb_flow_id") ?? undefined;
    const { error } = await supabase.auth.exchangeCodeForSession(
      code,
      flowId ? { flowId } : undefined,
    );
    if (!error) redirect(next);

    console.error("Email confirmation exchange failed:", error.code ?? error.name);
    // Typically: opened in a different browser (no verifier cookie), cookies
    // cleared, or the link was already used. Supabase confirmed the email
    // before redirecting here, so logging in will work.
    const differentBrowser =
      error.code === "pkce_code_verifier_not_found" ||
      error.code === "flow_state_not_found" ||
      error.code === "bad_code_verifier";
    redirect(differentBrowser ? "/login?error=session" : "/login?error=link");
  }

  if (tokenHash && type && ALLOWED_TYPES.includes(type)) {
    const { error } = await supabase.auth.verifyOtp({ type, token_hash: tokenHash });
    if (!error) redirect(next);
    console.error("Email confirmation failed:", error.code ?? error.name);
  }

  // Includes Supabase's own error redirects (e.g. ?error_code=otp_expired).
  redirect("/login?error=link");
}
