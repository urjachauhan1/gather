import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Card, type CardTone } from "@/components/ui/card";
import { EventCard } from "./event-card";
import {
  EasingDemo,
  LikeToggle,
  ReducedMotionStatus,
  StickerShake,
  TransitionDemo,
} from "./motion-demos";
import { Panel, SectionHeading } from "./section-heading";

const durations: Array<[ms: string, use: string]> = [
  ["150ms", "Hover, press, small color changes"],
  ["200–300ms", "Cards, toggles, state changes"],
  ["450ms", "Panels and tab content entering"],
];

export function MotionPanel() {
  return (
    <Panel>
      <section aria-labelledby="motion-title" className="flex flex-col gap-10">
        <SectionHeading id="motion-title" number="01" title="Motion with manners">
          Movement confirms that something happened. It is quick, springy, and always optional:
          built with plain CSS transitions and keyframes, no animation library needed.
        </SectionHeading>
        <div className="grid gap-5 md:grid-cols-[1fr_1.4fr]">
          <Card tone="butter" className="flex flex-col gap-5">
            <p className="text-eyebrow uppercase">Durations</p>
            <dl className="flex flex-col gap-4">
              {durations.map(([ms, use]) => (
                <div key={ms} className="flex flex-col">
                  <dt className="font-display text-h2">{ms}</dt>
                  <dd className="text-small text-ink-600">{use}</dd>
                </div>
              ))}
            </dl>
          </Card>
          <Card className="flex flex-col gap-5">
            <p className="text-eyebrow text-ink-600 uppercase">Easing</p>
            <EasingDemo />
          </Card>
        </div>
      </section>

      <section aria-labelledby="micro-title" className="flex flex-col gap-10">
        <SectionHeading id="micro-title" number="02" title="Micro-interactions">
          Try each one. Everything responds the moment you touch it.
        </SectionHeading>
        <div className="grid gap-5 md:grid-cols-2">
          <Demo title="Buttons lift & press" hint="Hover to lift, hold to squish." tone="lavender">
            <div className="flex flex-wrap gap-3">
              <Button>Start a Gather</Button>
              <Button variant="secondary">Vote now</Button>
            </div>
          </Demo>
          <Demo
            title="Instant feedback"
            hint="Tap the heart. It pops and counts right away."
            tone="blush"
          >
            <LikeToggle />
          </Demo>
          <Demo
            title="Card elevation"
            hint="Hover the card: it rises and tilts a hair."
            tone="cream"
          >
            <EventCard
              status="confirmed"
              tone="sage"
              title="Sunday hike"
              date="2026-11-15"
              detail="Mt. Tam · 9:00 AM"
              people={3}
            />
          </Demo>
          <Demo title="Sticker wiggle" hint="Hover a sticker, or shake them all." tone="butter">
            <StickerShake />
          </Demo>
          <div className="md:col-span-2">
            <Demo
              title="Tab transitions"
              hint="New content rises in, the same way the tabs above do."
              tone="sage"
            >
              <TransitionDemo />
            </Demo>
          </div>
        </div>
      </section>

      <section aria-labelledby="reduced-title" className="flex flex-col gap-6">
        <SectionHeading id="reduced-title" number="03" title="Reduced motion">
          When someone asks their device for less motion, every animation and transition becomes an
          instant change. Nothing important ever depends on movement.
        </SectionHeading>
        <div className="rounded-full bg-cream-50 px-5 py-3 shadow-paper md:self-start">
          <ReducedMotionStatus />
        </div>
      </section>
    </Panel>
  );
}

function Demo({
  title,
  hint,
  tone,
  children,
}: {
  title: string;
  hint: string;
  tone: CardTone;
  children: ReactNode;
}) {
  return (
    <Card tone={tone} className="flex h-full flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h3 className="font-display text-h2">{title}</h3>
        <p className="text-small text-ink-600">{hint}</p>
      </div>
      {children}
    </Card>
  );
}
