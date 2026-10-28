"use client";

import { cn } from "@/lib/utils/cn";
import { contrastRating, contrastRatio } from "@/lib/utils/contrast";
import { useCssVar } from "./hooks";

type SwatchProps = {
  token: string;
  use: string;
  /** Use light text on top of this color. */
  dark?: boolean;
  className?: string;
};

/** A paint-chip style swatch. The HEX is read live from the CSS token. */
export function ColorSwatch({ token, use, dark = false, className }: SwatchProps) {
  const hex = useCssVar(`--color-${token}`);

  return (
    <figure
      className={cn(
        "group flex flex-col overflow-hidden rounded-card bg-cream-50 shadow-paper transition duration-200 ease-gentle hover:-translate-y-1 hover:shadow-lift",
        className,
      )}
    >
      <div
        className="flex min-h-28 items-end p-4 md:min-h-36"
        style={{ backgroundColor: `var(--color-${token})` }}
      >
        <span
          aria-hidden="true"
          className={cn(
            "font-display text-h1 italic transition-transform duration-300 ease-spring group-hover:-rotate-6",
            dark ? "text-cream-50" : "text-ink-900",
          )}
        >
          Aa
        </span>
      </div>
      <figcaption className="flex flex-col gap-0.5 p-4">
        <span className="font-semibold">{token}</span>
        <span className="font-mono text-small text-ink-600">{hex || "…"}</span>
        <span className="text-small text-ink-600">{use}</span>
      </figcaption>
    </figure>
  );
}

type PairingProps = {
  background: string;
  foreground: string;
  title: string;
  note: string;
};

/** A realistic text-on-color combination with its live WCAG contrast ratio. */
export function ColorPairing({ background, foreground, title, note }: PairingProps) {
  const bg = useCssVar(`--color-${background}`);
  const fg = useCssVar(`--color-${foreground}`);
  const ratio = bg && fg ? contrastRatio(bg, fg) : null;

  return (
    <div
      className="flex min-h-44 flex-col justify-between gap-6 rounded-card p-6 shadow-paper"
      style={{ backgroundColor: `var(--color-${background})`, color: `var(--color-${foreground})` }}
    >
      <div className="flex flex-col gap-1">
        <p className="font-display text-h2">{title}</p>
        <p className="text-small">{note}</p>
      </div>
      <p className="flex flex-wrap items-center justify-between gap-2 text-small font-semibold">
        <span>
          {foreground} on {background}
        </span>
        {ratio && (
          <span className="rounded-full bg-cream-50 px-2.5 py-0.5 text-ink-900">
            {ratio.toFixed(1)}:1 · {contrastRating(ratio)}
          </span>
        )}
      </p>
    </div>
  );
}
