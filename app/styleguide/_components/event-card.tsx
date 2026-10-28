import { AvatarStack } from "@/components/ui/avatar";
import { Button, type ButtonVariant } from "@/components/ui/button";
import { Card, type CoverTone } from "@/components/ui/card";
import { DateBadge } from "@/components/ui/date-badge";
import { Sticker, type StickerTone } from "@/components/ui/sticker";
import { cn } from "@/lib/utils/cn";
import { friends } from "./mock-data";

// Styleguide-only preview of the Gather card (PROJECT_SPEC §5.6). The real,
// data-driven GatherCard is built in Milestone 4 (components/gather).

export type EventStatus = "upcoming" | "planning" | "confirmed";

type EventCardProps = {
  status: EventStatus;
  tone: CoverTone;
  title: string;
  date: string; // YYYY-MM-DD
  detail: string;
  people?: number;
  className?: string;
};

const statusCopy: Record<
  EventStatus,
  {
    eyebrow: string;
    sticker: string;
    stickerTone: StickerTone;
    cta: string;
    ctaVariant: ButtonVariant;
  }
> = {
  upcoming: {
    eyebrow: "Up next",
    sticker: "In 3 days",
    stickerTone: "cream",
    cta: "See the plan",
    ctaVariant: "soft",
  },
  planning: {
    eyebrow: "Your turn",
    sticker: "3 dates",
    stickerTone: "butter",
    cta: "Vote now",
    ctaVariant: "secondary",
  },
  confirmed: {
    eyebrow: "Confirmed",
    sticker: "It’s on!",
    stickerTone: "coral",
    cta: "I’m going!",
    ctaVariant: "primary",
  },
};

export function EventCard({
  status,
  tone,
  title,
  date,
  detail,
  people = 5,
  className,
}: EventCardProps) {
  const copy = statusCopy[status];

  return (
    <Card tone={tone} interactive className={cn("flex flex-col gap-6", className)}>
      <div className="flex items-start justify-between gap-3">
        <p className="text-eyebrow uppercase">{copy.eyebrow}</p>
        <Sticker tone={copy.stickerTone} tilt={3} size="sm">
          {copy.sticker}
        </Sticker>
      </div>

      <div className="flex items-center gap-4">
        {status === "planning" ? (
          <span className="inline-flex size-16 shrink-0 flex-col items-center justify-center rounded-full bg-cream-50 shadow-paper">
            <span className="font-display text-h3 leading-none font-semibold">?</span>
            <span className="text-eyebrow uppercase">TBD</span>
          </span>
        ) : (
          <DateBadge date={date} />
        )}
        <div className="flex min-w-0 flex-col gap-1">
          <h3 className="font-display text-h2">{title}</h3>
          <p className="text-small text-ink-600">{detail}</p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <AvatarStack people={friends.slice(0, people)} size="sm" label={`${people} friends`} />
        <Button variant={copy.ctaVariant} size="sm">
          {copy.cta}
        </Button>
      </div>
    </Card>
  );
}
