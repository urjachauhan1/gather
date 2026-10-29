import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { InvitationArt } from "@/components/auth/auth-art";
import { AuthShell } from "@/components/auth/auth-shell";
import { SignupForm } from "@/components/auth/signup-form";
import { getCurrentUser } from "@/lib/dal/auth";
import { safeNextPath } from "@/lib/utils/safe-next-path";

export const metadata: Metadata = { title: "Sign up" };

export default function SignupPage({ searchParams }: PageProps<"/signup">) {
  return (
    <AuthShell
      eyebrow="Less planning. More living."
      eyebrowTone="lavender"
      title={
        <>
          Let’s get you <span className="text-coral-600 italic">gathering.</span>
        </>
      }
      intro="Create an account to start plans, send one link to the group chat, and actually see your friends."
      panelClassName="bg-blush-200"
      quote="From “we should hang out” to “see you Saturday.”"
      art={<InvitationArt />}
    >
      <Suspense fallback={<SignupForm next="/dashboard" />}>
        <SignupFormForRequest searchParams={searchParams} />
      </Suspense>
    </AuthShell>
  );
}

async function SignupFormForRequest({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { next: rawNext } = await searchParams;
  const next = safeNextPath(Array.isArray(rawNext) ? rawNext[0] : rawNext);
  if (await getCurrentUser()) redirect(next);
  return <SignupForm next={next} />;
}
