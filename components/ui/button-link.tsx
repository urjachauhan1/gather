import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils/cn";
import { buttonStyles, type ButtonSize, type ButtonVariant } from "./button";

type ButtonLinkProps = ComponentProps<typeof Link> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

/**
 * A link styled as a button. Use it when the action navigates somewhere
 * ("Start a Gather"), so it stays a real link for keyboards, screen readers,
 * and "open in new tab".
 */
export function ButtonLink({
  variant = "primary",
  size = "md",
  className,
  ...props
}: ButtonLinkProps) {
  return <Link className={cn(buttonStyles({ variant, size }), className)} {...props} />;
}
