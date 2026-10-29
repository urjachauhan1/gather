"use client";

import Link from "next/link";
import { useState } from "react";
import { GatherCard } from "@/components/gather/gather-card";
import { Sparkle } from "@/components/shapes/shapes";
import { ButtonLink } from "@/components/ui/button-link";
import { EmptyState } from "@/components/ui/empty-state";
import { ArrowRightIcon, PlusIcon } from "@/components/ui/icons";
import { SegmentedControl, type SegmentOption } from "@/components/ui/segmented-control";
import { Sticker } from "@/components/ui/sticker";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/components/ui/toast";
import { cardPropsFor } from "@/lib/mock/gatherings";
import type { DashboardData, GatheringSummary } from "@/types/gathering";
import { DashboardWelcome } from "./dashboard-welcome";

/**
 * - "demo": the public sample dashboard at /demo. Cards open demo pages,
 *   "create" asks the visitor to sign up, and an empty-state preview is offered.
 * - "account": a signed-in user's real dashboard. Until Gathers can be created
 *   (Milestone 4) it's honestly empty.
 */
export type DashboardMode = "demo" | "account";

type DashboardLinks = { create: string; cardBase: string; archive?: string };

const linksFor: Record<DashboardMode, DashboardLinks> = {
  demo: { create: "/signup", cardBase: "/demo" },
  account: { create: "/gatherings/new", cardBase: "/gatherings", archive: "/past" },
};

type SectionId = "invited" | "upcoming" | "planning" | "past";
type Filter = "all" | SectionId;

type SectionConfig = {
  id: SectionId;
  title: string;
  /** Short name for the filter control. */
  label: string;
  kicker: string;
  empty: { title: string; body: string; art: "plus" | "sparkle"; withCreate?: boolean };
};

const sections: SectionConfig[] = [
  {
    id: "invited",
    title: "Invitations",
    label: "Invitations",
    kicker: "Needs your response",
    empty: {
      title: "You’re all caught up.",
      body: "When a friend invites you to a Gather, it lands here.",
      art: "sparkle",
    },
  },
  {
    id: "upcoming",
    title: "Upcoming",
    label: "Upcoming",
    kicker: "Locked in",
    empty: {
      title: "Nothing on the calendar yet.",
      body: "Confirmed plans show up here, soonest first.",
      art: "plus",
      withCreate: true,
    },
  },
  {
    id: "planning",
    title: "Plans in progress",
    label: "In progress",
    kicker: "Still deciding",
    empty: {
      title: "No plans in the works.",
      body: "Start one and let your friends vote on a date.",
      art: "plus",
      withCreate: true,
    },
  },
  {
    id: "past",
    title: "Past Gathers",
    label: "Past",
    kicker: "Memories",
    empty: {
      title: "Your story starts with the first Gather.",
      body: "Once a plan happens, it’s kept here.",
      art: "sparkle",
    },
  },
];

const emptyData: Omit<DashboardData, "user"> = {
  invited: [],
  upcoming: [],
  planning: [],
  past: [],
};

export function DashboardView({ data, mode }: { data: DashboardData; mode: DashboardMode }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [previewEmpty, setPreviewEmpty] = useState(false);
  const showToast = useToast();
  const links = linksFor[mode];

  const lists = mode === "demo" && previewEmpty ? emptyData : data;
  const total = sections.reduce((sum, section) => sum + lists[section.id].length, 0);

  const filterOptions: SegmentOption<Filter>[] = [
    { value: "all", label: `All · ${total}` },
    ...sections.map((section) => ({
      value: section.id,
      label: `${section.label} · ${lists[section.id].length}`,
    })),
  ];

  const visible = filter === "all" ? sections : sections.filter((section) => section.id === filter);
  const isEmpty = total === 0;
  const firstTime = isEmpty && filter === "all";

  function togglePreview(on: boolean) {
    setPreviewEmpty(on);
    showToast(
      on
        ? "Showing a brand-new account. Your sample plans are hidden, not deleted."
        : "Sample plans are back.",
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-12 px-5 py-10 md:px-8 md:py-14">
      <DashboardWelcome
        user={data.user}
        isNew={isEmpty}
        createHref={links.create}
        invitedCount={lists.invited.length}
        upcoming={lists.upcoming}
        planningCount={lists.planning.length}
      />

      {/* A brand-new account has nothing to filter; the demo always offers its preview switch. */}
      {(mode === "demo" || !isEmpty) && (
        <div className="flex flex-col gap-4 border-y border-line py-4 md:flex-row md:items-center md:justify-between">
          <SegmentedControl
            legend="Show"
            hideLegend
            scrollable
            size="sm"
            options={filterOptions}
            value={filter}
            onChange={setFilter}
          />
          {mode === "demo" && (
            <Switch
              label="Preview an empty dashboard"
              checked={previewEmpty}
              onChange={togglePreview}
            />
          )}
        </div>
      )}

      {firstTime ? (
        <EmptyState
          headingLevel="h2"
          title="Nothing planned yet."
          body="That’s about to change. Start a Gather, send one link to the group chat, and let your friends pick the date."
          action={
            <div className="flex flex-wrap justify-center gap-3">
              <CreateLink href={links.create} label="Start your first Gather" />
              {mode === "account" && (
                <ButtonLink href="/demo" variant="ghost">
                  See a sample dashboard
                </ButtonLink>
              )}
            </div>
          }
        />
      ) : (
        <div key={filter} className="flex animate-rise flex-col gap-16">
          {visible.map((section) => (
            <DashboardSection
              key={section.id}
              config={section}
              gatherings={lists[section.id]}
              links={links}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function DashboardSection({
  config,
  gatherings,
  links,
}: {
  config: SectionConfig;
  gatherings: GatheringSummary[];
  links: DashboardLinks;
}) {
  const headingId = `section-${config.id}`;

  return (
    <section aria-labelledby={headingId} className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="flex flex-col gap-1">
          <p className="text-eyebrow text-coral-600 uppercase">{config.kicker}</p>
          <h2 id={headingId} className="flex items-center gap-3 font-display text-h1">
            {config.title}
            {gatherings.length > 0 && (
              <Sticker tone="butter" size="sm" tilt={6} wiggle={false}>
                {gatherings.length}
              </Sticker>
            )}
          </h2>
        </div>
        {config.id === "past" && links.archive && gatherings.length > 0 && (
          <Link
            href={links.archive}
            className="inline-flex min-h-11 items-center gap-1.5 font-semibold underline-offset-4 hover:underline"
          >
            See the archive
            <ArrowRightIcon className="size-4" />
          </Link>
        )}
      </div>

      {gatherings.length === 0 ? (
        <EmptyState
          title={config.empty.title}
          body={config.empty.body}
          art={config.empty.art}
          action={
            config.empty.withCreate ? (
              <CreateLink href={links.create} label="Start a Gather" size="sm" />
            ) : undefined
          }
        />
      ) : (
        <ul className="grid gap-6 md:grid-cols-2">
          {gatherings.map((gathering) => (
            <li key={gathering.id}>
              <GatherCard {...cardPropsFor(gathering, links.cardBase)} />
            </li>
          ))}
          {config.id === "planning" && (
            <li>
              <NewGatherTile href={links.create} />
            </li>
          )}
        </ul>
      )}
    </section>
  );
}

function CreateLink({
  href,
  label,
  size = "md",
}: {
  href: string;
  label: string;
  size?: "sm" | "md";
}) {
  return (
    <ButtonLink href={href} size={size}>
      <PlusIcon className="size-4" />
      {label}
    </ButtonLink>
  );
}

/** A dashed "add another" tile that sits at the end of the plans list. */
function NewGatherTile({ href }: { href: string }) {
  return (
    <Link
      href={href}
      className="group flex h-full min-h-56 flex-col items-center justify-center gap-3 rounded-card border-2 border-dashed border-ink-400 p-6 text-center transition duration-200 ease-gentle hover:-translate-y-1 hover:border-coral-600 hover:bg-cream-50"
    >
      <span className="inline-flex size-14 items-center justify-center rounded-full bg-coral-600 text-white shadow-paper transition-transform duration-300 ease-spring group-hover:rotate-90">
        <PlusIcon className="size-6" />
      </span>
      <span className="font-display text-h2">Start something new</span>
      <span className="flex items-center gap-1.5 text-small text-ink-600">
        <Sparkle className="size-3" />
        Brunch? A trip? Pick a few dates and ask.
      </span>
    </Link>
  );
}
