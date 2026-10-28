import { PlusBurst, Sparkle, Squiggle, Tape } from "@/components/shapes/shapes";
import { Button } from "@/components/ui/button";
import { Card, type CoverTone } from "@/components/ui/card";
import { Sticker } from "@/components/ui/sticker";
import { cn } from "@/lib/utils/cn";
import { EventCard } from "./event-card";
import { Panel } from "./section-heading";

const principles: Array<{ title: string; body: string; tone: CoverTone; offset: string }> = [
  {
    title: "Momentum over completeness",
    body: "Every screen moves a plan one step closer to happening.",
    tone: "blush",
    offset: "",
  },
  {
    title: "Respect people’s time",
    body: "A guest can answer a Gather in under a minute.",
    tone: "sage",
    offset: "md:translate-y-10",
  },
  {
    title: "Warmth is a feature",
    body: "Friendly words, bright moments, never at the cost of clarity.",
    tone: "lavender",
    offset: "md:translate-y-3",
  },
];

const voice: Array<[label: string, line: string]> = [
  ["Empty state", "You’re all caught up."],
  ["Celebration", "Plan confirmed! See you Saturday."],
  ["Nudge", "No ideas yet. Toss one in."],
  ["Error", "This invite isn’t active anymore."],
];

export function OverviewPanel() {
  return (
    <Panel>
      {/* Hero */}
      <section aria-labelledby="hero-title" className="flex flex-col gap-8">
        <p className="flex items-center gap-2 text-eyebrow text-coral-600 uppercase">
          <Sparkle className="size-4" />
          Gather — Design direction 01
        </p>
        <h1 id="hero-title" className="font-display text-mega">
          <span className="block">
            Make plans.
            <PlusBurst className="ml-[0.08em] inline-block size-[0.72em] animate-float align-[-0.06em]" />
          </span>
          {/* inline-block so the sticker anchors to the end of the words, not the row */}
          <span className="relative inline-block font-normal text-coral-600 italic">
            Make memories.
            <Sticker
              aria-hidden="true"
              tone="lavender"
              size="lg"
              tilt={-6}
              className="absolute right-0 -bottom-6 uppercase md:-top-3 md:-right-6 md:bottom-auto"
            >
              Good times!
            </Sticker>
          </span>
        </h1>
        <div className="flex max-w-xl flex-col gap-6">
          <p className="text-h3 font-normal text-ink-600">
            A little less “we should hang out sometime.” A lot more actually doing it.
          </p>
          <Squiggle />
          <div className="flex flex-wrap items-center gap-3">
            <Button size="lg">Start a Gather</Button>
            <Button variant="ghost" size="lg">
              See how it works
            </Button>
          </div>
        </div>
      </section>

      {/* Layered, asymmetric preview of the app */}
      <section aria-labelledby="peek-title" className="relative grid gap-8 md:grid-cols-12">
        <h2 id="peek-title" className="sr-only">
          A peek at the app
        </h2>
        <div className="md:col-span-7 md:-rotate-1">
          <EventCard
            status="upcoming"
            tone="lavender"
            title="Friday dinner club"
            date="2026-11-13"
            detail="7 friends · 7:30 PM · Lula’s Café"
            people={7}
          />
        </div>
        <div className="md:col-span-5 md:mt-20 md:rotate-1">
          <EventCard
            status="planning"
            tone="sage"
            title="Weekend getaway"
            date="2026-11-21"
            detail="Pick your favorite date"
            people={4}
          />
        </div>
        <div className="relative pt-4 md:col-span-5 md:col-start-2 md:-mt-6">
          <Tape className="top-0 left-8 z-10 rotate-[-8deg]" />
          <Card tone="butter" stacked className="flex -rotate-2 flex-col items-start gap-4">
            <p className="text-eyebrow uppercase">Empty state</p>
            <p className="font-display text-h1">
              Nothing planned yet. <span className="italic">That’s about to change.</span>
            </p>
            <Button size="sm">Start your first Gather</Button>
          </Card>
        </div>
        <div className="flex flex-col gap-4 md:col-span-4 md:col-start-8 md:mt-12">
          <p className="text-eyebrow text-ink-600 uppercase">How Gather talks</p>
          <ul className="flex flex-col gap-3">
            {voice.map(([label, line], index) => (
              <li
                key={label}
                className={cn(
                  "flex flex-col gap-0.5 rounded-card bg-cream-50 px-5 py-4 shadow-paper transition duration-200 ease-gentle hover:-translate-y-0.5 hover:shadow-lift",
                  index % 2 === 0 ? "md:-rotate-1" : "md:translate-x-6 md:rotate-1",
                )}
              >
                <span className="text-eyebrow text-coral-600 uppercase">{label}</span>
                <span className="font-display text-h3 font-medium">{line}</span>
              </li>
            ))}
          </ul>
        </div>
        <Sparkle className="absolute -top-6 right-4 hidden size-10 animate-float md:block" />
      </section>

      {/* Principles */}
      <section aria-labelledby="principles-title" className="flex flex-col gap-10">
        <h2 id="principles-title" className="max-w-2xl font-display text-display">
          Less planning. <span className="text-coral-600 italic">More living.</span>
        </h2>
        <ol className="grid gap-5 md:grid-cols-3 md:gap-6">
          {principles.map((principle, index) => (
            <li key={principle.title} className={principle.offset}>
              <Card tone={principle.tone} interactive className="flex h-full flex-col gap-3">
                <span
                  aria-hidden="true"
                  className="font-display text-display text-coral-600 italic"
                >
                  0{index + 1}
                </span>
                <h3 className="font-display text-h2">{principle.title}</h3>
                <p className="text-ink-600">{principle.body}</p>
              </Card>
            </li>
          ))}
        </ol>
      </section>
    </Panel>
  );
}
