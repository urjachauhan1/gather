import type { ReactNode } from "react";
import { Sparkle, Tape } from "@/components/shapes/shapes";
import { Card } from "@/components/ui/card";
import { Sticker, type StickerTone } from "@/components/ui/sticker";
import { cn } from "@/lib/utils/cn";

type AuthShellProps = {
  eyebrow: string;
  eyebrowTone: StickerTone;
  title: ReactNode;
  intro: string;
  /** Background of the scrapbook panel on wide screens. */
  panelClassName: string;
  quote: ReactNode;
  /** Decorative scrapbook art for the panel (see auth-art.tsx). */
  art: ReactNode;
  children: ReactNode;
};

/**
 * Shared layout for the log-in and sign-up pages: an editorial headline and
 * the form taped onto a paper card, beside a decorative scrapbook panel
 * (wide screens only — on phones the form comes first).
 */
export function AuthShell({
  eyebrow,
  eyebrowTone,
  title,
  intro,
  panelClassName,
  quote,
  art,
  children,
}: AuthShellProps) {
  return (
    <div className="mx-auto grid w-full max-w-6xl flex-1 gap-12 px-5 py-10 md:px-8 md:py-14 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-16">
      <div className="mx-auto flex w-full max-w-md flex-col gap-8 lg:mx-0">
        <div className="flex flex-col items-start gap-4">
          <Sticker tone={eyebrowTone} tilt={-3} size="sm" className="uppercase">
            {eyebrow}
          </Sticker>
          <h1 className="font-display text-display">{title}</h1>
          <p className="text-h3 font-normal text-ink-600">{intro}</p>
        </div>
        <div className="relative pt-4">
          <Tape className="top-0 right-10 z-10 rotate-3" />
          <Card stacked>{children}</Card>
        </div>
      </div>

      <aside aria-hidden="true" className="relative hidden lg:block">
        <div className={cn("flex flex-col gap-8 rounded-sheet p-10", panelClassName)}>
          <p className="flex items-start gap-3 font-display text-h1 font-normal italic">
            <Sparkle className="mt-2 size-6 shrink-0" />
            <span>{quote}</span>
          </p>
          {art}
        </div>
      </aside>
    </div>
  );
}
