"use client";

import { Button } from "@/components/ui/button";
import { ToastProvider, useToast } from "@/components/ui/toast";

function ToastButtons() {
  const showToast = useToast();
  return (
    <div className="flex flex-wrap gap-3">
      <Button variant="secondary" onClick={() => showToast("Link copied ✓")}>
        Show a toast
      </Button>
      <Button
        variant="soft"
        onClick={() => showToast("Demo only — nothing was saved. Accounts arrive in Milestone 2.")}
      >
        Show a demo notice
      </Button>
    </div>
  );
}

/** The styleguide has no app shell, so it brings its own ToastProvider. */
export function ToastDemo() {
  return (
    <ToastProvider>
      <ToastButtons />
    </ToastProvider>
  );
}
