import { Sparkle, Tape } from "@/components/shapes/shapes";
import { AvatarStack } from "@/components/ui/avatar";
import { buttonStyles } from "@/components/ui/button";
import { DateBadge } from "@/components/ui/date-badge";
import { Sticker } from "@/components/ui/sticker";
import { getDemoGathering, people } from "@/lib/mock/gatherings";
import { cn } from "@/lib/utils/cn";

const pollRows = [
  { label: "Fri, Nov 13", yes: 3 },
  { label: "Sat, Nov 14", yes: 5, best: true },
  { label: "Sun, Nov 15", yes: 2 },
];

/**
 * Layered scrapbook composition of the product: a plan card, a date poll,
 * an invitation ticket, and a chat bubble. Purely illustrative (aria-hidden,
 * nothing focusable); the same ideas are explained in text further down.
 * On phones the pieces stack with a little overlap; from md they're pinned
 * around a fixed-height stage.
 */
export function HeroCollage({ className }: { className?: string }) {
  const birthday = getDemoGathering("sams-27th")!;

  return (
    <div className={cn("relative", className)}>
      <p className="sr-only">
        Illustration: a birthday plan card, a date poll where Saturday is the best fit, and an
        invitation ticket.
      </p>
      <div aria-hidden="true" className="relative flex flex-col gap-0 md:block md:h-[34rem]">
        {/* Plan card */}
        <div className="relative z-10 w-[88%] -rotate-3 self-start rounded-card bg-blush-200 p-5 shadow-lift md:absolute md:top-10 md:left-0 md:w-[64%] md:p-6">
          <div className="flex items-start justify-between gap-3">
            <p className="text-eyebrow uppercase">Up next</p>
            <Sticker tone="coral" size="sm" tilt={6} wiggle={false}>
              It’s on!
            </Sticker>
          </div>
          <div className="mt-4 flex items-center gap-4">
            <DateBadge date="2026-11-14" />
            <div className="min-w-0">
              <p className="font-display text-h2">{birthday.title}</p>
              <p className="text-small text-ink-600">7:30 PM · {birthday.location}</p>
            </div>
          </div>
          <div className="mt-5 flex items-center justify-between gap-3">
            <AvatarStack people={birthday.members} size="sm" label="Guests" />
            <span
              className={cn(buttonStyles({ variant: "soft", size: "sm" }), "pointer-events-none")}
            >
              I’m going!
            </span>
          </div>
        </div>

        {/* Date poll */}
        <div className="relative z-20 -mt-4 w-[82%] rotate-2 self-end rounded-card bg-cream-50 p-5 shadow-lift md:absolute md:top-0 md:right-0 md:mt-0 md:w-[50%]">
          <p className="font-display text-h3 font-semibold">Which Saturday?</p>
          <ul className="mt-3 flex flex-col gap-2.5">
            {pollRows.map((row) => (
              <li key={row.label} className="flex flex-col gap-1">
                <span className="flex items-center justify-between gap-2 text-small">
                  <span className="font-semibold">{row.label}</span>
                  {row.best ? (
                    <Sticker tone="butter" size="sm" tilt={-3} wiggle={false}>
                      Best fit
                    </Sticker>
                  ) : (
                    <span className="text-ink-600">{row.yes} yes</span>
                  )}
                </span>
                <span className="h-1.5 overflow-hidden rounded-full bg-cream-200">
                  <span
                    className={cn(
                      "block h-full rounded-full",
                      row.best ? "bg-coral-600" : "bg-ink-400",
                    )}
                    style={{ width: `${(row.yes / 7) * 100}%` }}
                  />
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Invitation ticket */}
        <div className="relative z-30 -mt-3 w-[80%] -rotate-2 self-start pt-3 md:absolute md:right-[6%] md:bottom-4 md:mt-0 md:w-[52%]">
          <Tape className="top-0 left-1/2 z-10 -translate-x-1/2 rotate-3" />
          <div className="overflow-hidden rounded-card bg-lavender-200 shadow-lift">
            <div className="p-5">
              <p className="text-eyebrow uppercase">You’re invited</p>
              <p className="mt-1 font-display text-h2">Ramen crawl 🍜</p>
            </div>
            <div className="flex items-center justify-between gap-3 border-t-2 border-dashed border-ink-400/40 px-5 py-3">
              <span className="text-small">{people.leo.name.split(" ")[0]} + 3 friends</span>
              <span className={cn(buttonStyles({ size: "sm" }), "pointer-events-none")}>Join</span>
            </div>
          </div>
        </div>

        {/* Chat bubble */}
        <div className="relative z-30 -mt-2 max-w-[70%] rotate-3 self-end rounded-[1.5rem_1.5rem_0.4rem_1.5rem] bg-ink-900 px-4 py-3 text-small text-cream-50 shadow-lift md:absolute md:bottom-6 md:left-0 md:mt-0 md:max-w-[38%]">
          ok who’s actually booking this?? 😅
        </div>
        <Sparkle className="absolute top-[46%] right-[48%] z-30 hidden size-8 md:block" />
        <Sparkle
          tone="coral-light"
          className="absolute bottom-0 left-[38%] z-0 hidden size-5 md:block"
        />
      </div>
    </div>
  );
}
