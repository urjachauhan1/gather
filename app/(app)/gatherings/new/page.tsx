import type { Metadata } from "next";
import { ComingSoon } from "@/components/layout/coming-soon";
import { ButtonLink } from "@/components/ui/button-link";
import { requireUser } from "@/lib/dal/auth";

export const metadata: Metadata = { title: "Create a Gather" };

export default async function NewGatheringPage() {
  await requireUser("/gatherings/new");

  return (
    <ComingSoon
      eyebrow="Create a Gather"
      title="Your next plan starts here."
      body="Soon you’ll name the plan, suggest two to five dates, and get one link to share with the group. Creating Gathers is the next big piece being built."
      milestone="Milestone 4"
      tone="lavender"
      actions={
        <>
          <ButtonLink href="/dashboard">Back to your dashboard</ButtonLink>
          <ButtonLink href="/demo" variant="ghost">
            See a sample dashboard
          </ButtonLink>
        </>
      }
    />
  );
}
