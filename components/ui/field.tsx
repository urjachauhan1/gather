import type { ReactNode } from "react";

/** Shared input styles, used by Input and Textarea. */
export const controlClasses =
  "w-full rounded-control border-[1.5px] border-ink-400 bg-cream-50 px-4 text-body text-ink-900 " +
  "placeholder:text-ink-600 transition duration-150 ease-gentle " +
  "hover:border-ink-600 focus-visible:border-coral-600 focus-visible:shadow-paper " +
  "aria-invalid:border-danger-700 data-[valid=true]:border-success-700 " +
  "disabled:cursor-not-allowed disabled:border-line disabled:bg-cream-200 disabled:text-ink-400";

export type FieldMessages = {
  hint?: string;
  /** Validation error. Takes priority over hint and success. */
  error?: string;
  /** Positive confirmation, e.g. "Looks good!". */
  success?: string;
};

type FieldProps = FieldMessages & {
  id: string;
  label: string;
  /** Right-aligned extra next to the label, e.g. a character counter. */
  aside?: ReactNode;
  children: ReactNode;
};

/**
 * Wraps a form control with an always-visible label and one message line
 * (error, success, or hint). Input and Textarea point aria-describedby at that
 * message (see describedBy) so screen readers read it along with the label.
 */
export function Field({ id, label, hint, error, success, aside, children }: FieldProps) {
  const message = error ?? success ?? hint;

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-small font-semibold text-ink-900">
          {label}
        </label>
        {aside}
      </div>
      {children}
      {message && (
        <p
          id={`${id}-message`}
          className={
            error
              ? "flex items-start gap-1.5 text-small text-danger-700"
              : success
                ? "flex items-start gap-1.5 text-small text-success-700"
                : "text-small text-ink-600"
          }
        >
          {error ? <ErrorIcon /> : success ? <CheckIcon /> : null}
          {message}
        </p>
      )}
    </div>
  );
}

export function describedBy(id: string, { hint, error, success }: FieldMessages) {
  return hint || error || success ? `${id}-message` : undefined;
}

// Messages pair an icon with text so color is never the only signal.
function ErrorIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="currentColor"
      className="mt-0.5 size-4 shrink-0"
    >
      <path
        fillRule="evenodd"
        d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm0-12a.75.75 0 0 1 .75.75v4a.75.75 0 0 1-1.5 0v-4A.75.75 0 0 1 10 6Zm0 8.5a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="currentColor"
      className="mt-0.5 size-4 shrink-0"
    >
      <path
        fillRule="evenodd"
        d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm3.86-10.03a.75.75 0 0 0-1.22-.87l-3.3 4.62-1.81-1.8a.75.75 0 1 0-1.06 1.06l2.44 2.44a.75.75 0 0 0 1.14-.1l3.81-5.35Z"
        clipRule="evenodd"
      />
    </svg>
  );
}
