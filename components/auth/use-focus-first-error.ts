"use client";

import { useEffect, type RefObject } from "react";

/**
 * After a failed submit, move keyboard focus to the first invalid field (or,
 * if the problem isn't tied to a field, to the form's alert) so keyboard and
 * screen-reader users land right on what needs fixing (PROJECT_SPEC §5.9).
 */
export function useFocusFirstError(
  state: { status: string },
  formRef: RefObject<HTMLFormElement | null>,
  alertRef: RefObject<HTMLDivElement | null>,
) {
  useEffect(() => {
    if (state.status !== "error") return;
    const invalid = formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]');
    (invalid ?? alertRef.current)?.focus();
  }, [state, formRef, alertRef]);
}
