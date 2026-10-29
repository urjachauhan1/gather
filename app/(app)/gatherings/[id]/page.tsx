import type { Metadata } from "next";
import { ComingSoon } from "@/components/layout/coming-soon";
import { ButtonLink } from "@/components/ui/button-link";
import { requireUser } from "@/lib/dal/auth";

export const metadata: Metadata = { title: "Gather details" };

/**
 * Placeholder for a real Gather's page. There's no data to look up yet
 * (Milestone 4), and sample Gathers live under the public /demo instead.
 * The loading.tsx beside this page is the Suspense boundary for reading
 * the params and session at request time.
 */
export default async function GatheringPage({ params }: PageProps<"/gatherings/[id]">) {
  const { id } = await params;
  await requireUser(`/gatherings/${encodeURIComponent(id)}`);

  return (
    <ComingSoon
      eyebrow="Gather details"
      title="Plans will live here."
      body="Each Gather will get a page showing who’s in, which dates work, the activity vote, and the link to share."
      milestone="Milestone 4"
      tone="sage"
      actions={<ButtonLink href="/dashboard">Back to your dashboard</ButtonLink>}
    />
  );
}
