import type { ReactNode } from "react";
import { PlusBurst, Sparkle } from "@/components/shapes/shapes";
import { cn } from "@/lib/utils/cn";

type EmptyStateProps = {
  title: string;
  body?: string;
  /** One clear next step (PROJECT_SPEC §5.8), usually a ButtonLink. */
  action?: ReactNode;
  art?: "plus" | "sparkle";
  headingLevel?: "h1" | "h2" | "h3";
  className?: string;
};

/** A friendly "nothing here yet" message: a little illustration, a headline, one action. */
export function EmptyState({
  title,
  body,
  action,
  art = "plus",
  headingLevel: Heading = "h3",
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center gap-4 rounded-card border-2 border-dashed border-line px-6 py-10 text-center md:py-12",
        className,
      )}
    >
      {art === "plus" ? (
        <PlusBurst className="size-16 -rotate-6" />
      ) : (
        <span
          aria-hidden="true"
          className="relative inline-flex size-16 items-center justify-center"
        >
          <Sparkle className="size-10" />
          <Sparkle tone="coral-light" className="absolute top-0 right-0 size-4" />
          <Sparkle tone="butter" className="absolute bottom-1 left-0 size-3" />
        </span>
      )}
      <Heading className="font-display text-h2">{title}</Heading>
      {body && <p className="max-w-[40ch] text-ink-600">{body}</p>}
      {action}
    </div>
  );
}
