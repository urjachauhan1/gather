import type { ReactNode, Ref } from "react";
import { cn } from "@/lib/utils/cn";

type FormAlertProps = {
  tone: "error" | "info" | "success";
  children: ReactNode;
  ref?: Ref<HTMLDivElement>;
};

const tones = {
  error: "bg-coral-100 text-danger-700",
  info: "bg-lavender-200 text-ink-900",
  success: "bg-sage-200 text-ink-900",
};

const icons = { error: "!", info: "i", success: "✓" };

/**
 * A message about the whole form (not one field). Errors use role="alert" so
 * screen readers announce them; it can also take focus (tabIndex -1) so the
 * form can move focus to it after a failed submit.
 */
export function FormAlert({ tone, children, ref }: FormAlertProps) {
  return (
    <div
      ref={ref}
      tabIndex={-1}
      role={tone === "error" ? "alert" : "status"}
      className={cn("flex items-start gap-3 rounded-control px-4 py-3 text-small", tones[tone])}
    >
      <span
        aria-hidden="true"
        className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-cream-50 text-eyebrow font-semibold"
      >
        {icons[tone]}
      </span>
      <span>{children}</span>
    </div>
  );
}
