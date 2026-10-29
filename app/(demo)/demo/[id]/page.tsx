import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GatherCard } from "@/components/gather/gather-card";
import { ComingSoon } from "@/components/layout/coming-soon";
import { ButtonLink } from "@/components/ui/button-link";
import { cardPropsFor, demoGatherings, getDemoGathering } from "@/lib/mock/gatherings";

// Prerender a page for each sample Gather. Cache Components requires at
// least one param here; unknown ids fall through to notFound() below.
export function generateStaticParams() {
  return demoGatherings.map((gathering) => ({ id: gathering.id }));
}

export async function generateMetadata({ params }: PageProps<"/demo/[id]">): Promise<Metadata> {
  const { id } = await params;
  return { title: getDemoGathering(id)?.title ?? "Sample Gather" };
}

export default async function DemoGatheringPage({ params }: PageProps<"/demo/[id]">) {
  const { id } = await params;
  const gathering = getDemoGathering(id);
  if (!gathering) notFound();

  return (
    <ComingSoon
      eyebrow="Sample Gather"
      title={gathering.title}
      body="In the real app, this page shows the full plan: who’s in, which dates work, the activity vote, and the link to share. Here’s the card you tapped in the meantime."
      milestone="Milestone 4"
      tone={gathering.cover}
      actions={
        <>
          <ButtonLink href="/demo">Back to the demo</ButtonLink>
          <ButtonLink href="/signup" variant="ghost">
            Create an account
          </ButtonLink>
        </>
      }
    >
      <div className="mx-auto w-full max-w-md">
        <GatherCard {...cardPropsFor(gathering)} headingLevel="h2" />
      </div>
    </ComingSoon>
  );
}
