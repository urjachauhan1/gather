"use client";

import { useId, type ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

export type SegmentOption<T extends string> = {
  value: T;
  label: string;
  /** Optional decoration before the label (an icon or color dot). */
  icon?: ReactNode;
};

type SegmentedControlProps<T extends string> = {
  legend: string;
  /** Visually hide the legend while keeping it for screen readers. */
  hideLegend?: boolean;
  options: SegmentOption<T>[];
  value: T | null;
  onChange: (value: T) => void;
  size?: "sm" | "md";
  className?: string;
};

/**
 * A pill-shaped single choice built on native radio buttons, so arrow-key
 * navigation and screen-reader announcements come for free.
 */
export function SegmentedControl<T extends string>({
  legend,
  hideLegend = false,
  options,
  value,
  onChange,
  size = "md",
  className,
}: SegmentedControlProps<T>) {
  const name = useId();

  return (
    <fieldset className={cn("flex flex-col gap-2", className)}>
      <legend className={cn("mb-2 text-small font-semibold text-ink-900", hideLegend && "sr-only")}>
        {legend}
      </legend>
      <div className="inline-flex w-fit max-w-full flex-wrap gap-1 rounded-full bg-cream-200 p-1">
        {options.map((option) => (
          <label key={option.value} className="relative">
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={() => onChange(option.value)}
              className="peer sr-only"
            />
            <span
              className={cn(
                "inline-flex cursor-pointer items-center gap-1.5 rounded-full font-semibold text-ink-600",
                "transition duration-200 ease-gentle select-none hover:text-ink-900 active:scale-[0.96]",
                "peer-checked:bg-cream-50 peer-checked:text-ink-900 peer-checked:shadow-paper",
                "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-coral-600",
                size === "sm"
                  ? "min-h-11 px-3.5 text-small"
                  : "min-h-11 px-4 text-small md:text-body",
              )}
            >
              {option.icon}
              {option.label}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
