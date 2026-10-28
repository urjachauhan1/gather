import type { ComponentProps } from "react";
import { cn } from "@/lib/utils/cn";
import { Spinner } from "./spinner";

export type ButtonVariant = "primary" | "secondary" | "soft" | "ghost" | "destructive";
export type ButtonSize = "lg" | "md" | "sm";

type ButtonProps = ComponentProps<"button"> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Shows a spinner, disables the button, and announces it as busy. */
  loading?: boolean;
};

const base =
  "relative inline-flex items-center justify-center gap-2 rounded-full font-sans font-semibold " +
  "whitespace-nowrap select-none transition duration-150 ease-gentle " +
  "disabled:pointer-events-none disabled:opacity-45";

// Pill buttons lift on hover and compress on press (§5.7).
const lift =
  "shadow-paper hover:-translate-y-0.5 hover:shadow-lift active:translate-y-0 active:scale-[0.97] active:shadow-none";

const variants: Record<ButtonVariant, string> = {
  // The one main action on a screen.
  primary: cn(lift, "bg-coral-600 text-white hover:bg-coral-700"),
  // Strong but neutral: "Vote now", "See details".
  secondary: cn(lift, "bg-ink-900 text-cream-50"),
  // Quiet action on colored cards: "It's happening!".
  soft: cn(lift, "bg-cream-50 text-ink-900"),
  // Text-only with an underline that draws in on hover.
  ghost:
    "text-ink-900 after:absolute after:inset-x-5 after:bottom-2.5 after:h-0.5 after:origin-left " +
    "after:scale-x-0 after:rounded-full after:bg-current after:transition-transform after:duration-200 " +
    "after:ease-gentle hover:after:scale-x-100 active:scale-[0.97]",
  // Always place behind a confirmation dialog when wired to a real action.
  destructive: cn(
    lift,
    "border-[1.5px] border-danger-700 bg-cream-50 text-danger-700 hover:bg-danger-700 hover:text-white",
  ),
};

// Every size meets the 44×44px minimum touch target.
const sizes: Record<ButtonSize, string> = {
  lg: "min-h-14 px-8 text-body",
  md: "min-h-12 px-6 text-body",
  sm: "min-h-11 px-4 text-small",
};

/**
 * Button classes on their own, for things that look like a button but aren't
 * one — a navigation link (see ButtonLink) or a call-to-action inside a card link.
 */
export function buttonStyles({
  variant = "primary",
  size = "md",
}: { variant?: ButtonVariant; size?: ButtonSize } = {}) {
  return cn(base, variants[variant], sizes[size]);
}

export function Button({
  variant = "primary",
  size = "md",
  loading = false,
  type = "button",
  disabled,
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cn(buttonStyles({ variant, size }), className)}
      {...props}
    >
      {loading && <Spinner />}
      {children}
    </button>
  );
}
