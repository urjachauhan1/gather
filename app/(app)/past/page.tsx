import type { Metadata } from "next";
import { ComingSoon } from "@/components/layout/coming-soon";
import { ButtonLink } from "@/components/ui/button-link";
import { requireUser } from "@/lib/dal/auth";

export const metadata: Metadata = { title: "Past Gathers" };

export default async function PastPage() {
  await requireUser("/past");

  return (
    <ComingSoon
      eyebrow="Past Gathers"
      title="Every plan you made happen."
      body="This archive will collect your past Gathers, newest first, once you’ve made some."
      milestone="Milestone 7"
      tone="sage"
      actions={<ButtonLink href="/dashboard">Back to your dashboard</ButtonLink>}
    />
  );
}
