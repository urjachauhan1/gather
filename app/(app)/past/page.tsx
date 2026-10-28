import type { Metadata } from "next";
import { ComingSoon } from "@/components/layout/coming-soon";
import { ButtonLink } from "@/components/ui/button-link";

export const metadata: Metadata = { title: "Past Gathers" };

export default function PastPage() {
  return (
    <ComingSoon
      eyebrow="Past Gathers"
      title="Every plan you made happen."
      body="This archive will collect your past Gathers, newest first. Your recent ones already appear at the bottom of the dashboard."
      milestone="Milestone 7"
      tone="sage"
      actions={<ButtonLink href="/dashboard">Back to the demo</ButtonLink>}
    />
  );
}
