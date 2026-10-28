import { cn } from "@/lib/utils/cn";

// Decorative scrapbook shapes (§5.1). All are aria-hidden: they add personality,
// never information. Colors come from tokens via fill-*/stroke-* classes.

type ShapeProps = { className?: string };

/** Butter circle with a coral plus — the "make a plan" motif. */
export function PlusBurst({ className }: ShapeProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 120 120" className={cn("size-28", className)}>
      <circle cx="60" cy="60" r="58" className="fill-butter-200" />
      <path
        d="M60 22v76M22 60h76"
        className="stroke-coral-600"
        strokeWidth="7"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Four-point sparkle star. */
export function Sparkle({ className }: ShapeProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 40 40" className={cn("size-8 fill-coral-600", className)}>
      <path d="M20 0c1.6 10.4 4.6 15.4 20 20-15.4 4.6-18.4 9.6-20 20-1.6-10.4-4.6-15.4-20-20C15.4 15.4 18.4 10.4 20 0Z" />
    </svg>
  );
}

/** Hand-drawn wavy underline. */
export function Squiggle({ className }: ShapeProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 200 20" fill="none" className={cn("h-4 w-40", className)}>
      <path
        d="M2 12c16-12 28-12 44 0s28 12 44 0 28-12 44 0 28 12 44 0 16-8 20-6"
        className="stroke-coral-400"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** A strip of washi tape, for "taping" cards onto the page. */
export function Tape({ className }: ShapeProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute block h-7 w-24 bg-butter-200/80 shadow-paper [clip-path:polygon(3%_0,97%_4%,100%_100%,0_96%)]",
        className,
      )}
    />
  );
}
