import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils/cn";
import { Field, controlClasses, describedBy, type FieldMessages } from "./field";

type TextareaProps = ComponentProps<"textarea"> &
  FieldMessages & {
    id: string;
    label: string;
    aside?: ReactNode;
  };

export function Textarea({
  id,
  label,
  hint,
  error,
  success,
  aside,
  className,
  rows = 4,
  ...props
}: TextareaProps) {
  return (
    <Field id={id} label={label} hint={hint} error={error} success={success} aside={aside}>
      <textarea
        id={id}
        rows={rows}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, { hint, error, success })}
        data-valid={success && !error ? true : undefined}
        className={cn(controlClasses, "resize-y py-3", className)}
        {...props}
      />
    </Field>
  );
}
