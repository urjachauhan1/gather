import type { ReactNode } from "react";
import { Sparkle, Tape } from "@/components/shapes/shapes";
import { Avatar, AvatarStack } from "@/components/ui/avatar";
import { Sticker } from "@/components/ui/sticker";
import { cn } from "@/lib/utils/cn";
import { getDemoGathering, people } from "@/lib/mock/gatherings";

type InvitationTicketProps = {
  /** The buttons or links at the bottom of the ticket. */
  actions: ReactNode;
  /** Match the ticket's notches to whatever is behind it (default: page cream). */
  notchClassName?: string;
  headingId?: string;
};

/**
 * Scrapbook "ticket" invitation for the sample Gather "Sam’s 27th birthday",
 * as a guest would see it from a share link (PROJECT_SPEC §3.3).
 */
export function InvitationTicket({
  actions,
  notchClassName = "bg-cream-100",
  headingId = "invite-title",
}: InvitationTicketProps) {
  const gathering = getDemoGathering("sams-27th")!;

  return (
    <article aria-labelledby={headingId} className="relative mx-auto w-full max-w-md pt-4">
      <Tape className="top-0 left-1/2 z-10 -translate-x-1/2 -rotate-3" />
      <Sparkle className="absolute -top-2 -left-2 z-10 size-7 animate-float md:-left-6" />

      <div className="overflow-hidden rounded-card bg-cream-50 shadow-stack">
        <div className="flex flex-col gap-4 bg-coral-100 p-6 pt-8 md:p-8">
          <div className="flex items-center gap-3">
            <Avatar name={people.sam.name} color={people.sam.color} />
            <p className="text-small">
              <span className="font-semibold">Sam</span> invited you
            </p>
          </div>
          <h3 id={headingId} className="font-display text-h1">
            Sam’s 27th <span className="text-coral-600 italic">birthday</span>
          </h3>
        </div>

        {/* Perforated tear line with ticket notches */}
        <div aria-hidden="true" className="relative h-0 border-t-2 border-dashed border-line">
          <span className={cn("absolute -top-3 -left-3 size-6 rounded-full", notchClassName)} />
          <span className={cn("absolute -top-3 -right-3 size-6 rounded-full", notchClassName)} />
        </div>

        <dl className="grid grid-cols-2 gap-x-4 gap-y-5 p-6 md:px-8">
          <div className="flex flex-col gap-1">
            <dt className="text-eyebrow text-ink-600 uppercase">When</dt>
            <dd className="font-semibold">{gathering.dateOptions} dates proposed</dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className="text-eyebrow text-ink-600 uppercase">Where</dt>
            <dd className="font-semibold">{gathering.location}</dd>
          </div>
          <div className="col-span-2 flex flex-col gap-2">
            <dt className="text-eyebrow text-ink-600 uppercase">Who’s in</dt>
            <dd>
              <AvatarStack
                people={gathering.members}
                size="sm"
                label={`${gathering.members.length} friends invited`}
              />
            </dd>
          </div>
        </dl>

        <div className="flex flex-wrap items-center gap-2 px-6 pb-6 md:px-8 md:pb-8">{actions}</div>
      </div>

      <Sticker tone="lavender" tilt={6} className="absolute top-14 -right-1 md:-right-6">
        RSVP by Fri
      </Sticker>
    </article>
  );
}
