import type { ComponentProps } from "react";
import { cn } from "@/lib/utils/cn";

export type CardTone = "cream" | "lavender" | "sage" | "butter" | "blush" | "coral";
export type CoverTone = "lavender" | "sage" | "butter" | "blush";

type CardProps = ComponentProps<"div"> & {
  tone?: CardTone;
  /** Layered-paper look: a second sheet peeks out from behind the card. */
  stacked?: boolean;
  /** Lifts and tilts slightly on hover, for cards the user can act on. */
  interactive?: boolean;
};

export const toneClasses: Record<CardTone, string> = {
  cream: "bg-cream-50",
  lavender: "bg-lavender-200",
  sage: "bg-sage-200",
  butter: "bg-butter-200",
  blush: "bg-blush-200",
  coral: "bg-coral-100",
};

export const coverTones: CoverTone[] = ["lavender", "sage", "butter", "blush"];

export function Card({
  tone = "cream",
  stacked = false,
  interactive = false,
  className,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        "relative rounded-card p-5 text-ink-900 md:p-7",
        toneClasses[tone],
        stacked ? "shadow-stack" : "shadow-paper",
        interactive &&
          "transition duration-200 ease-gentle hover:-translate-y-1 hover:-rotate-[0.6deg] hover:shadow-lift",
        className,
      )}
      {...props}
    />
  );
}
