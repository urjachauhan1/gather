import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils/cn";
import { Field, controlClasses, describedBy, type FieldMessages } from "./field";

type InputProps = ComponentProps<"input"> &
  FieldMessages & {
    id: string;
    label: string;
    aside?: ReactNode;
  };

export function Input({ id, label, hint, error, success, aside, className, ...props }: InputProps) {
  return (
    <Field id={id} label={label} hint={hint} error={error} success={success} aside={aside}>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, { hint, error, success })}
        data-valid={success && !error ? true : undefined}
        className={cn(controlClasses, "min-h-12", className)}
        {...props}
      />
    </Field>
  );
}
