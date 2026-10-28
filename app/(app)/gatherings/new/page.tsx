import type { Metadata } from "next";
import { ComingSoon } from "@/components/layout/coming-soon";
import { ButtonLink } from "@/components/ui/button-link";

export const metadata: Metadata = { title: "Create a Gather" };

export default function NewGatheringPage() {
  return (
    <ComingSoon
      eyebrow="Create a Gather"
      title="Your next plan starts here."
      body="Soon you’ll name the plan, suggest two to five dates, and get one link to share with the group. For now, explore the sample plans."
      milestone="Milestone 4"
      tone="lavender"
      actions={
        <>
          <ButtonLink href="/dashboard">Back to the demo</ButtonLink>
          <ButtonLink href="/#how" variant="ghost">
            How it will work
          </ButtonLink>
        </>
      }
    />
  );
}
