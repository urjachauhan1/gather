import type { ComponentProps } from "react";
import { cn } from "@/lib/utils/cn";

export type StickerTone = "butter" | "sage" | "lavender" | "blush" | "coral" | "ink" | "cream";
type StickerTilt = -6 | -3 | 0 | 3 | 6;
type StickerSize = "sm" | "md" | "lg";

type StickerProps = ComponentProps<"span"> & {
  tone?: StickerTone;
  tilt?: StickerTilt;
  size?: StickerSize;
  /** Gives the sticker a little shake when hovered. */
  wiggle?: boolean;
};

const tones: Record<StickerTone, string> = {
  butter: "bg-butter-200 text-ink-900",
  sage: "bg-sage-200 text-ink-900",
  lavender: "bg-lavender-200 text-ink-900",
  blush: "bg-blush-200 text-ink-900",
  coral: "bg-coral-600 text-white",
  ink: "bg-ink-900 text-cream-50",
  cream: "bg-cream-50 text-ink-900",
};

const tilts: Record<StickerTilt, string> = {
  [-6]: "-rotate-6",
  [-3]: "-rotate-3",
  0: "",
  3: "rotate-3",
  6: "rotate-6",
};

const sizes: Record<StickerSize, string> = {
  sm: "px-2.5 py-0.5 text-eyebrow",
  md: "px-3.5 py-1 text-small",
  lg: "px-5 py-2 text-body md:text-h3",
};

/** Sticker-style status label, e.g. "Best fit", "Confirmed" (§5.1, §5.6). */
export function Sticker({
  tone = "butter",
  tilt = -3,
  size = "md",
  wiggle = true,
  className,
  ...props
}: StickerProps) {
  return (
    <span
      className={cn(
        // Reset font settings so a sticker looks the same inside a serif or italic heading.
        "inline-flex items-center gap-1.5 rounded-full font-sans font-semibold tracking-normal whitespace-nowrap not-italic shadow-paper",
        tones[tone],
        tilts[tilt],
        sizes[size],
        wiggle && "hover:animate-wiggle",
        className,
      )}
      {...props}
    />
  );
}
