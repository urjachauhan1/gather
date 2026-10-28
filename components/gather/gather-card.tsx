import Link from "next/link";
import type { ReactNode } from "react";
import { AvatarStack } from "@/components/ui/avatar";
import { buttonStyles, type ButtonVariant } from "@/components/ui/button";
import { Card, type CoverTone } from "@/components/ui/card";
import { DateBadge } from "@/components/ui/date-badge";
import { Sticker, type StickerTone } from "@/components/ui/sticker";
import { cn } from "@/lib/utils/cn";
import type { GatheringStage, Person } from "@/types/gathering";

type GatherCardProps = {
  href: string;
  stage: GatheringStage;
  tone: CoverTone;
  title: string;
  detail: string;
  people: Person[];
  /** Confirmed date (YYYY-MM-DD). Without one, the card shows a "TBD" stamp. */
  date?: string;
  /** Overrides the stage's default sticker text. */
  sticker?: string;
  /** Buttons shown instead of the call-to-action pill (e.g. quick RSVP). */
  actions?: ReactNode;
  headingLevel?: "h2" | "h3";
  className?: string;
};

const stageStyles: Record<
  GatheringStage,
  {
    eyebrow: string;
    sticker: string;
    stickerTone: StickerTone;
    cta: string;
    ctaVariant: ButtonVariant;
  }
> = {
  invited: {
    eyebrow: "Invitation",
    sticker: "Needs you",
    stickerTone: "coral",
    cta: "Respond",
    ctaVariant: "primary",
  },
  planning: {
    eyebrow: "In planning",
    sticker: "Voting open",
    stickerTone: "butter",
    cta: "See votes",
    ctaVariant: "secondary",
  },
  upcoming: {
    eyebrow: "Up next",
    sticker: "It’s on!",
    stickerTone: "cream",
    cta: "See the plan",
    ctaVariant: "soft",
  },
  past: {
    eyebrow: "Memory",
    sticker: "Done",
    stickerTone: "cream",
    cta: "Look back",
    ctaVariant: "soft",
  },
};

/**
 * A Gather as a little poster in its cover color (PROJECT_SPEC §5.6).
 * The whole card is one link: the title's link stretches over the card
 * (the "stretched link" pattern), so there are no nested interactive elements.
 */
export function GatherCard({
  href,
  stage,
  tone,
  title,
  detail,
  people,
  date,
  sticker,
  actions,
  headingLevel: Heading = "h3",
  className,
}: GatherCardProps) {
  const style = stageStyles[stage];

  return (
    <Card
      tone={tone}
      interactive
      className={cn(
        "flex h-full flex-col gap-6",
        // Show the focus ring on the whole card when its link is focused.
        "has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-coral-600 has-[a:focus-visible]:outline-solid",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <p className="text-eyebrow uppercase">{style.eyebrow}</p>
        <Sticker tone={style.stickerTone} tilt={3} size="sm" wiggle={false}>
          {sticker ?? style.sticker}
        </Sticker>
      </div>

      <div className="flex items-center gap-4">
        {date ? (
          <DateBadge date={date} />
        ) : (
          <span className="inline-flex size-16 shrink-0 flex-col items-center justify-center rounded-full bg-cream-50 shadow-paper">
            <span aria-hidden="true" className="font-display text-h3 leading-none font-semibold">
              ?
            </span>
            <span className="text-eyebrow uppercase">TBD</span>
          </span>
        )}
        <div className="flex min-w-0 flex-col gap-1">
          <Heading className="font-display text-h2">
            <Link
              href={href}
              className="outline-none after:absolute after:inset-0 after:rounded-card"
            >
              {title}
            </Link>
          </Heading>
          <p className="text-small text-ink-600">{detail}</p>
        </div>
      </div>

      <div className="mt-auto flex flex-wrap items-center justify-between gap-4">
        <AvatarStack people={people} size="sm" label={`${people.length} people`} />
        {actions ? (
          // Above the stretched link so these stay separately clickable.
          <div className="relative z-10 flex flex-wrap gap-2">{actions}</div>
        ) : (
          <span
            aria-hidden="true"
            className={cn(
              buttonStyles({ variant: style.ctaVariant, size: "sm" }),
              "pointer-events-none",
            )}
          >
            {style.cta}
            <span aria-hidden="true">→</span>
          </span>
        )}
      </div>
    </Card>
  );
}
