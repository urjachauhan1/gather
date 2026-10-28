"use client";

import { useState, type ReactNode } from "react";
import { AvailabilityPoll } from "@/components/gather/availability-poll";
import { GatherCard } from "@/components/gather/gather-card";
import { InvitationTicket } from "@/components/gather/invitation-ticket";
import { ButtonLink } from "@/components/ui/button-link";
import { SegmentedControl, type SegmentOption } from "@/components/ui/segmented-control";
import { cardPropsFor, getDemoGathering } from "@/lib/mock/gatherings";
import { cn } from "@/lib/utils/cn";

type Preview = "plans" | "voting" | "invites";

const options: SegmentOption<Preview>[] = [
  { value: "plans", label: "Group plans" },
  { value: "voting", label: "Date voting" },
  { value: "invites", label: "Invitations" },
];

const copy: Record<Preview, { title: string; body: string; backdrop: string }> = {
  plans: {
    title: "Every plan gets its own cover.",
    body: "Your week reads at a glance: what’s locked in, what’s still being decided, and what needs your answer.",
    // Neutral, so the colorful cards stand out.
    backdrop: "bg-cream-200",
  },
  voting: {
    title: "Find the date that works.",
    body: "Try it: answer for each date and watch “Best fit” move. (It’s a demo, so nothing is saved.)",
    backdrop: "bg-sage-200",
  },
  invites: {
    title: "One link. Zero chasing.",
    body: "Friends open your link, see what’s happening, and join in seconds — straight from the group chat.",
    backdrop: "bg-blush-200",
  },
};

export function ProductPreviews() {
  const [preview, setPreview] = useState<Preview>("plans");
  const { title, body, backdrop } = copy[preview];

  let stage: ReactNode;
  if (preview === "plans") {
    stage = (
      <div className="grid gap-5 md:grid-cols-2">
        <GatherCard
          {...cardPropsFor(getDemoGathering("friday-dinner-club")!)}
          className="md:-rotate-1"
        />
        <GatherCard
          {...cardPropsFor(getDemoGathering("weekend-getaway")!)}
          className="md:mt-10 md:rotate-1"
        />
      </div>
    );
  } else if (preview === "voting") {
    stage = <AvailabilityPoll />;
  } else {
    stage = (
      <InvitationTicket
        headingId="preview-invite-title"
        notchClassName="bg-blush-200"
        actions={
          <ButtonLink href="/dashboard" size="md">
            See it in the demo
          </ButtonLink>
        }
      />
    );
  }

  return (
    <section
      id="peek"
      aria-labelledby="peek-title"
      className="mx-auto flex w-full max-w-6xl scroll-mt-24 flex-col gap-10 px-5 py-20 md:px-8 md:py-28"
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex max-w-2xl flex-col gap-4">
          <p className="text-eyebrow text-coral-600 uppercase">Peek inside</p>
          <h2 id="peek-title" className="font-display text-display">
            Made for groups, <span className="italic">not spreadsheets.</span>
          </h2>
        </div>
        <SegmentedControl
          legend="Choose a preview"
          hideLegend
          scrollable
          options={options}
          value={preview}
          onChange={setPreview}
        />
      </div>

      <div
        className={cn(
          "rounded-sheet p-4 transition-colors duration-300 ease-gentle md:p-10",
          backdrop,
        )}
      >
        <div
          key={preview}
          className={cn(
            "grid animate-rise gap-8",
            // The two plan cards need the full width; the other previews sit beside their text.
            preview !== "plans" && "lg:grid-cols-[0.8fr_1.2fr] lg:items-center",
          )}
        >
          <div className="flex flex-col gap-3 px-2 pt-2 md:px-0">
            <h3 className="font-display text-h1">{title}</h3>
            <p className="max-w-[40ch] text-ink-600" aria-live="polite">
              {body}
            </p>
          </div>
          {stage}
        </div>
      </div>
    </section>
  );
}
