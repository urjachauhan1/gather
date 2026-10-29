import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { WelcomeBackArt } from "@/components/auth/auth-art";
import { AuthShell } from "@/components/auth/auth-shell";
import { LoginForm, type AuthNotice } from "@/components/auth/login-form";
import { getCurrentUser } from "@/lib/dal/auth";
import { safeNextPath } from "@/lib/utils/safe-next-path";

export const metadata: Metadata = { title: "Log in" };

type SearchParams = Record<string, string | string[] | undefined>;

function single(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

function noticeFor(params: SearchParams): AuthNotice | undefined {
  if (single(params.error) === "link") {
    return {
      tone: "error",
      message:
        "That confirmation link has expired or was already used. Try logging in — if your email isn’t confirmed yet, sign up again for a fresh link.",
    };
  }
  if (single(params.error) === "session") {
    return {
      tone: "info",
      message:
        "If you just clicked your confirmation link, your email is confirmed — please log in to continue. (We couldn’t sign you in automatically, usually because the link was opened in a different browser.)",
    };
  }
  if (single(params["signed-out"]) !== undefined) {
    return { tone: "success", message: "You’re signed out. See you soon!" };
  }
  if (single(params.next) !== undefined) {
    return { tone: "info", message: "Log in to continue to that page." };
  }
  return undefined;
}

export default function LoginPage({ searchParams }: PageProps<"/login">) {
  return (
    <AuthShell
      eyebrow="Welcome back"
      eyebrowTone="butter"
      title={
        <>
          Good to see you <span className="text-coral-600 italic">again.</span>
        </>
      }
      intro="Log in to pick up where your plans left off."
      panelClassName="bg-lavender-200"
      quote="“Saturday works for everyone.” Words a group chat never says."
      art={<WelcomeBackArt />}
    >
      {/* The search params and session are request data, so they're read
          inside a Suspense boundary; the shell above prerenders. */}
      <Suspense fallback={<LoginForm next="/dashboard" />}>
        <LoginFormForRequest searchParams={searchParams} />
      </Suspense>
    </AuthShell>
  );
}

async function LoginFormForRequest({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const params = await searchParams;
  const next = safeNextPath(single(params.next));
  // Already signed in? Skip the form (proxy.ts usually catches this first).
  if (await getCurrentUser()) redirect(next);
  return <LoginForm next={next} notice={noticeFor(params)} />;
}
