"use client";

import { useFormStatus } from "react-dom";
import { Button } from "@/components/ui/button";

/** A full-width submit button that shows a spinner while its form is sending. */
export function SubmitButton({
  children,
  pendingLabel,
}: {
  children: string;
  pendingLabel: string;
}) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" size="lg" loading={pending} className="w-full">
      {pending ? pendingLabel : children}
    </Button>
  );
}
