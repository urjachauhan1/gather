"use client"; // Error boundaries must be Client Components

import { Button } from "@/components/ui/button";
import { ButtonLink } from "@/components/ui/button-link";
import { EmptyState } from "@/components/ui/empty-state";

/** Friendly fallback if the dashboard fails to render. Never shows raw error details. */
export default function DashboardError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <div className="mx-auto w-full max-w-3xl px-5 py-16 md:px-8">
      <EmptyState
        headingLevel="h1"
        art="sparkle"
        title="That didn’t load."
        body="Something went wrong on our side while loading your plans. Try again in a moment."
        action={
          <div className="flex flex-wrap justify-center gap-3">
            <Button onClick={() => retry()}>Try again</Button>
            <ButtonLink href="/" variant="ghost">
              Go home
            </ButtonLink>
          </div>
        }
      />
    </div>
  );
}
