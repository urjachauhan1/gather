"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import type { AuthError } from "@supabase/supabase-js";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { safeNextPath } from "@/lib/utils/safe-next-path";
import {
  firstFieldErrors,
  logInSchema,
  signUpSchema,
  type FieldErrors,
  type LogInInput,
  type SignUpInput,
} from "@/lib/validation/auth";

// Server Actions are public HTTP endpoints: anyone can call them with any
// input. So each one validates on the server and never trusts the form.

export type SignUpState =
  | { status: "idle" }
  | {
      status: "error";
      message?: string;
      fieldErrors?: FieldErrors<SignUpInput>;
      values: { displayName: string; email: string };
    }
  | { status: "check-email"; email: string };

export type LogInState =
  | { status: "idle" }
  | {
      status: "error";
      message?: string;
      fieldErrors?: FieldErrors<LogInInput>;
      values: { email: string };
    };

const NOT_CONFIGURED = "Accounts aren’t switched on yet. Try the demo in the meantime.";
const GENERIC = "Something went wrong on our side. Please try again in a moment.";
const MISCONFIGURED = "Accounts aren’t set up correctly yet. Please try again later.";

/**
 * A server-log line for an auth failure: HTTP status, Supabase's error code,
 * and its message with any email addresses redacted. Never includes the
 * password, keys, or tokens. Some errors (like a rejected API key) carry no
 * `code`, so the status and message are what make them diagnosable.
 */
function describeAuthError(error: AuthError): string {
  const message = error.message.replace(/[^\s@]+@[^\s@]+/g, "[email]");
  return `${error.status ?? "?"} ${error.code ?? "(no code)"}: ${message}`;
}

/** 401 = Supabase didn't accept the publishable key (wrong project, deleted, or mistyped). */
function isRejectedApiKey(error: AuthError): boolean {
  return error.status === 401 && !error.code;
}

function text(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

async function siteOrigin(): Promise<string> {
  const headerList = await headers();
  const origin = headerList.get("origin");
  if (origin) return origin;
  const host = headerList.get("x-forwarded-host") ?? headerList.get("host") ?? "localhost:3000";
  const protocol = headerList.get("x-forwarded-proto") ?? "http";
  return `${protocol}://${host}`;
}

export async function signUp(_previous: SignUpState, formData: FormData): Promise<SignUpState> {
  const values = { displayName: text(formData, "displayName"), email: text(formData, "email") };
  const parsed = signUpSchema.safeParse({ ...values, password: text(formData, "password") });
  if (!parsed.success) {
    return { status: "error", fieldErrors: firstFieldErrors(parsed.error), values };
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) return { status: "error", message: NOT_CONFIGURED, values };

  const origin = await siteOrigin();
  const next = safeNextPath(text(formData, "next"));

  const { error } = await supabase.auth.signUp({
    email: parsed.data.email,
    password: parsed.data.password,
    options: {
      // Stored on the auth user now; Milestone 3 copies it into `profiles`.
      data: { display_name: parsed.data.displayName },
      // Supabase's default confirmation email sends people back to this URL
      // with a one-time code, which /auth/confirm exchanges for a session.
      // Supabase only honors URLs on the project's Redirect URLs allow list,
      // so a spoofed Origin header can't send the link anywhere else.
      emailRedirectTo: `${origin}/auth/confirm?next=${encodeURIComponent(next)}`,
    },
  });

  if (error) {
    switch (error.code) {
      case "weak_password":
        return {
          status: "error",
          fieldErrors: { password: "Pick a stronger password — try a longer phrase." },
          values,
        };
      case "email_address_invalid":
        return {
          status: "error",
          fieldErrors: { email: "That email address can’t be used. Try another one." },
          values,
        };
      case "over_email_send_rate_limit":
      case "over_request_rate_limit":
        return {
          status: "error",
          message: "We’ve sent a lot of emails just now. Please wait a few minutes and try again.",
          values,
        };
      case "signup_disabled":
      case "email_provider_disabled":
        return { status: "error", message: NOT_CONFIGURED, values };
      case "email_address_not_authorized":
        // Supabase's built-in email service only delivers to members of the
        // project's team. Custom SMTP lifts this (Milestone 8).
        return {
          status: "error",
          fieldErrors: {
            email:
              "While Gather is in testing, only invited addresses can sign up. Try the demo instead!",
          },
          values,
        };
      default:
        if (isRejectedApiKey(error)) {
          console.error(
            "Sign-up failed: Supabase rejected NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY. Check that it belongs to the project in NEXT_PUBLIC_SUPABASE_URL.",
          );
          return { status: "error", message: MISCONFIGURED, values };
        }
        console.error("Sign-up failed:", describeAuthError(error));
        return { status: "error", message: GENERIC, values };
    }
  }

  // Same answer whether or not the address already had an account, so the
  // form can't be used to find out who has signed up.
  return { status: "check-email", email: parsed.data.email };
}

export async function logIn(_previous: LogInState, formData: FormData): Promise<LogInState> {
  const values = { email: text(formData, "email") };
  const parsed = logInSchema.safeParse({ ...values, password: text(formData, "password") });
  if (!parsed.success) {
    return { status: "error", fieldErrors: firstFieldErrors(parsed.error), values };
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) return { status: "error", message: NOT_CONFIGURED, values };

  const { error } = await supabase.auth.signInWithPassword(parsed.data);

  if (error) {
    switch (error.code) {
      case "invalid_credentials":
        return { status: "error", message: "That email and password don’t match.", values };
      case "email_not_confirmed":
        return {
          status: "error",
          message: "Please confirm your email first — the link is in your inbox.",
          values,
        };
      case "over_request_rate_limit":
        return {
          status: "error",
          message: "Too many attempts. Please wait a minute and try again.",
          values,
        };
      default:
        if (isRejectedApiKey(error)) {
          console.error(
            "Log-in failed: Supabase rejected NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY. Check that it belongs to the project in NEXT_PUBLIC_SUPABASE_URL.",
          );
          return { status: "error", message: MISCONFIGURED, values };
        }
        console.error("Log-in failed:", describeAuthError(error));
        return { status: "error", message: GENERIC, values };
    }
  }

  // redirect() must run outside try/catch: it works by throwing.
  redirect(safeNextPath(text(formData, "next")));
}

export async function signOut(): Promise<void> {
  const supabase = await createSupabaseServerClient();
  // Clears the session cookies and revokes the refresh token on Supabase.
  // scope "local" signs out this browser only, not the user's other devices.
  if (supabase) await supabase.auth.signOut({ scope: "local" });
  redirect("/login?signed-out=1");
}
