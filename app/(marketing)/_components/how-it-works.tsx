import type { ReactNode } from "react";
import { Card, type CoverTone } from "@/components/ui/card";
import { DateBadge } from "@/components/ui/date-badge";
import { Sticker } from "@/components/ui/sticker";
import { cn } from "@/lib/utils/cn";

type Step = {
  verb: string;
  title: string;
  body: string;
  tone: CoverTone;
  offset: string;
  art: ReactNode;
};

const steps: Step[] = [
  {
    verb: "Propose",
    title: "Toss out a few dates",
    body: "Name the plan, suggest two to five times, and add an idea or two. Then drop one link in the group chat.",
    tone: "lavender",
    offset: "",
    art: (
      <div className="flex gap-2">
        <DateBadge date="2026-11-13" size="sm" className="-rotate-6" />
        <DateBadge date="2026-11-14" size="sm" className="rotate-3" />
        <DateBadge date="2026-11-21" size="sm" className="-rotate-2" />
      </div>
    ),
  },
  {
    verb: "Decide",
    title: "Friends answer in a tap",
    body: "Everyone marks Yes, Maybe, or No and votes on what to do. Gather spots the date that works best.",
    tone: "butter",
    offset: "md:translate-y-12",
    art: (
      <div className="flex flex-wrap items-center gap-2">
        {["Yes", "Maybe", "No"].map((answer, index) => (
          <span
            key={answer}
            className={cn(
              "rounded-full px-3.5 py-1.5 text-small font-semibold shadow-paper",
              index === 0 ? "bg-ink-900 text-cream-50" : "bg-cream-50",
            )}
          >
            {answer}
          </span>
        ))}
        <Sticker tone="sage" size="sm" tilt={6} wiggle={false}>
          Best fit
        </Sticker>
      </div>
    ),
  },
  {
    verb: "Go",
    title: "Lock it in and show up",
    body: "The host confirms the winner, and everyone sees one clear plan: when, where, and who’s coming.",
    tone: "sage",
    offset: "md:translate-y-4",
    art: (
      <div className="flex items-center gap-3">
        <Sticker tone="coral" tilt={-6} wiggle={false}>
          It’s on!
        </Sticker>
        <span className="text-small font-semibold">Sat, Nov 14 · 7:30 PM</span>
      </div>
    ),
  },
];

export function HowItWorks() {
  return (
    <section
      id="how"
      aria-labelledby="how-title"
      className="mx-auto flex w-full max-w-6xl scroll-mt-24 flex-col gap-12 px-5 py-20 md:px-8 md:py-28"
    >
      <div className="flex max-w-2xl flex-col gap-4">
        <p className="text-eyebrow text-coral-600 uppercase">How Gather works</p>
        <h2 id="how-title" className="font-display text-display">
          Three steps from <span className="italic">maybe</span> to{" "}
          <span className="italic">done.</span>
        </h2>
      </div>

      <ol className="grid gap-6 md:grid-cols-3 md:pb-12">
        {steps.map((step, index) => (
          <li key={step.verb} className={step.offset}>
            <Card tone={step.tone} interactive className="flex h-full flex-col gap-5">
              <div className="flex items-baseline gap-3">
                <span
                  aria-hidden="true"
                  className="font-display text-display text-coral-600 italic"
                >
                  {index + 1}
                </span>
                <span className="text-eyebrow uppercase">{step.verb}</span>
              </div>
              <h3 className="font-display text-h2">{step.title}</h3>
              <p className="text-ink-600">{step.body}</p>
              <div aria-hidden="true" className="mt-auto pt-2">
                {step.art}
              </div>
            </Card>
          </li>
        ))}
      </ol>
    </section>
  );
}
