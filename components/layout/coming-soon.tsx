import type { ReactNode } from "react";
import { PlusBurst, Sparkle, Tape } from "@/components/shapes/shapes";
import { Card, type CardTone } from "@/components/ui/card";
import { Sticker } from "@/components/ui/sticker";

type ComingSoonProps = {
  eyebrow: string;
  title: string;
  body: string;
  /** Which roadmap milestone builds this page, e.g. "Milestone 4". */
  milestone: string;
  tone?: CardTone;
  /** Links that keep the visitor moving (e.g. back to the demo). */
  actions: ReactNode;
  /** Optional preview shown under the message. */
  children?: ReactNode;
};

/**
 * An honest placeholder for a route that exists in the navigation but isn't
 * built yet. Says what's coming and in which milestone, instead of faking it.
 */
export function ComingSoon({
  eyebrow,
  title,
  body,
  milestone,
  tone = "butter",
  actions,
  children,
}: ComingSoonProps) {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-10 px-5 py-14 md:px-8 md:py-20">
      <div className="relative pt-4">
        <Tape className="top-0 left-10 z-10 -rotate-6" />
        <Card tone={tone} stacked className="flex flex-col items-start gap-5">
          <div className="flex w-full items-start justify-between gap-4">
            <p className="text-eyebrow uppercase">{eyebrow}</p>
            <Sticker tone="cream" tilt={3} size="sm">
              Coming in {milestone}
            </Sticker>
          </div>
          <h1 className="font-display text-display">{title}</h1>
          <p className="max-w-[50ch] text-h3 font-normal text-ink-600">{body}</p>
          <div className="flex flex-wrap items-center gap-3">{actions}</div>
        </Card>
        <PlusBurst className="absolute -right-3 -bottom-8 size-20 animate-float md:-right-10" />
        <Sparkle className="absolute -top-2 right-16 size-6" />
      </div>
      {children}
    </div>
  );
}
