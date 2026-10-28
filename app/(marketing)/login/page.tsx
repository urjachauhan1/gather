import type { Metadata } from "next";
import { ComingSoon } from "@/components/layout/coming-soon";
import { ButtonLink } from "@/components/ui/button-link";

export const metadata: Metadata = { title: "Log in" };

export default function LoginPage() {
  return (
    <ComingSoon
      eyebrow="Log in"
      title="Nothing to log in to — yet."
      body="Accounts arrive in the next milestone. You can explore everything in the demo without one."
      milestone="Milestone 2"
      tone="butter"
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
