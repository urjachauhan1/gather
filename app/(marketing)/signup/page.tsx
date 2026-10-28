import type { Metadata } from "next";
import { ComingSoon } from "@/components/layout/coming-soon";
import { ButtonLink } from "@/components/ui/button-link";

export const metadata: Metadata = { title: "Sign up" };

export default function SignupPage() {
  return (
    <ComingSoon
      eyebrow="Create an account"
      title="Accounts are almost here."
      body="Sign-up with email and password is the next thing being built. Until then, the demo shows how Gather works with sample plans."
      milestone="Milestone 2"
      tone="lavender"
      actions={
        <>
          <ButtonLink href="/dashboard">Explore the demo</ButtonLink>
          <ButtonLink href="/" variant="ghost">
            Back to home
          </ButtonLink>
        </>
      }
    />
  );
}
