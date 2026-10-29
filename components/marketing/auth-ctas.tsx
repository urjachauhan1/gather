import { Suspense } from "react";
import { ButtonLink } from "@/components/ui/button-link";
import type { ButtonSize, ButtonVariant } from "@/components/ui/button";
import { ArrowRightIcon } from "@/components/ui/icons";
import { getCurrentUser } from "@/lib/dal/auth";

// Calls to action that change once someone is signed in ("Go to your
// dashboard" instead of "Start a Gather"). Each reads the session, so each
// sits in its own small Suspense boundary: the rest of the landing page stays
// prerendered, and the signed-out version shows until the check finishes.

type CtaProps = { size?: ButtonSize; variant?: ButtonVariant };

function StartCta({ size = "lg", variant = "primary" }: CtaProps) {
  return (
    <ButtonLink href="/signup" size={size} variant={variant}>
      Start a Gather
      <ArrowRightIcon className="size-4.5" />
    </ButtonLink>
  );
}

async function PrimaryCtaForSession(props: CtaProps) {
  const user = await getCurrentUser();
  if (!user) return <StartCta {...props} />;
  return (
    <ButtonLink href="/dashboard" size={props.size ?? "lg"} variant={props.variant ?? "primary"}>
      Go to your dashboard
      <ArrowRightIcon className="size-4.5" />
    </ButtonLink>
  );
}

/** "Start a Gather" → /signup, or "Go to your dashboard" when signed in. */
export function PrimaryCta(props: CtaProps) {
  return (
    <Suspense fallback={<StartCta {...props} />}>
      <PrimaryCtaForSession {...props} />
    </Suspense>
  );
}

function SignedOutHeaderActions({ stacked }: { stacked: boolean }) {
  const size = stacked ? "lg" : "sm";
  return (
    <>
      <ButtonLink href="/login" variant={stacked ? "soft" : "ghost"} size={size}>
        Log in
      </ButtonLink>
      <ButtonLink href="/signup" size={size}>
        Sign up
      </ButtonLink>
    </>
  );
}

async function HeaderActionsForSession({ stacked }: { stacked: boolean }) {
  const user = await getCurrentUser();
  if (!user) return <SignedOutHeaderActions stacked={stacked} />;
  return (
    <ButtonLink href="/dashboard" size={stacked ? "lg" : "sm"}>
      Your dashboard
    </ButtonLink>
  );
}

/** Log in / Sign up, or a dashboard link when signed in. */
export function HeaderActions({ stacked = false }: { stacked?: boolean }) {
  return (
    <Suspense fallback={<SignedOutHeaderActions stacked={stacked} />}>
      <HeaderActionsForSession stacked={stacked} />
    </Suspense>
  );
}
