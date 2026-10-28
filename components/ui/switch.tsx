"use client";

import { useId } from "react";

type SwitchProps = {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
};

/** On/off toggle: a native checkbox with role="switch", styled as a pill track. */
export function Switch({ label, checked, onChange }: SwitchProps) {
  const id = useId();

  return (
    <label
      htmlFor={id}
      className="inline-flex min-h-11 cursor-pointer items-center gap-3 select-none"
    >
      <input
        id={id}
        type="checkbox"
        role="switch"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="peer sr-only"
      />
      <span
        aria-hidden="true"
        className="relative h-7 w-12 shrink-0 rounded-full bg-ink-400 transition-colors duration-200 ease-gentle peer-checked:bg-coral-600 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-coral-600 after:absolute after:top-1 after:left-1 after:size-5 after:rounded-full after:bg-cream-50 after:shadow-paper after:transition-transform after:duration-200 after:ease-spring peer-checked:after:translate-x-5"
      />
      <span className="text-small font-semibold text-ink-900">{label}</span>
    </label>
  );
}
