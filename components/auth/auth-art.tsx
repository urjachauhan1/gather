import { PlusBurst, Sparkle, Tape } from "@/components/shapes/shapes";
import { InvitationTicket } from "@/components/gather/invitation-ticket";
import { AvatarStack } from "@/components/ui/avatar";
import { buttonStyles } from "@/components/ui/button";
import { DateBadge } from "@/components/ui/date-badge";
import { Sticker } from "@/components/ui/sticker";
import { getDemoGathering } from "@/lib/mock/gatherings";
import { cn } from "@/lib/utils/cn";

// Decorative scrapbook art for the auth pages' side panel. AuthShell hides the
// whole panel from screen readers, so nothing in here may be focusable.

/** Sign up: the invitation a friend would send you. */
export function InvitationArt() {
  return (
    <InvitationTicket
      headingId="auth-art-invite"
      notchClassName="bg-blush-200"
      actions={<span className={cn(buttonStyles(), "pointer-events-none")}>Join this Gather</span>}
    />
  );
}

/** Log in: the plan that's waiting for you, plus the group chat finally agreeing. */
export function WelcomeBackArt() {
  const dinner = getDemoGathering("friday-dinner-club")!;

  return (
    <div className="relative flex flex-col gap-6 pt-4">
      <Tape className="top-0 left-12 z-10 -rotate-6" />
      <div className="-rotate-2 rounded-card bg-cream-50 p-6 shadow-stack">
        <div className="flex items-start justify-between gap-3">
          <p className="text-eyebrow text-coral-600 uppercase">Waiting for you</p>
          <Sticker tone="coral" tilt={6} size="sm" wiggle={false}>
            It’s on!
          </Sticker>
        </div>
        <div className="mt-4 flex items-center gap-4">
          <DateBadge date={dinner.date!} />
          <div>
            <p className="font-display text-h2">{dinner.title}</p>
            <p className="text-small text-ink-600">
              {dinner.time} · {dinner.location}
            </p>
          </div>
        </div>
        <div className="mt-5 flex items-center justify-between gap-3">
          <AvatarStack people={dinner.members} size="sm" label="Guests" />
          <span
            className={cn(buttonStyles({ variant: "soft", size: "sm" }), "pointer-events-none")}
          >
            See the plan
          </span>
        </div>
      </div>

      <div className="flex flex-col items-end gap-3 pr-4">
        <p className="max-w-[80%] rotate-2 rounded-[1.5rem_1.5rem_0.4rem_1.5rem] bg-ink-900 px-4 py-3 text-cream-50 shadow-lift">
          wait, everyone said yes?? 🥳
        </p>
        <p className="max-w-[70%] -rotate-1 rounded-[1.5rem_1.5rem_1.5rem_0.4rem] bg-cream-50 px-4 py-3 shadow-paper">
          see you friday!
        </p>
      </div>

      <PlusBurst className="absolute -right-6 -bottom-6 size-24 animate-float" />
      <Sparkle className="absolute bottom-16 left-4 size-7" />
    </div>
  );
}
