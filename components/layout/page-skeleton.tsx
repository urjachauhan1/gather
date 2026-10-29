/**
 * Placeholder shown while a signed-in page checks the session.
 *
 * Each protected page needs its own loading.tsx that renders this — one
 * shared boundary higher up isn't enough. On a client navigation (say,
 * /dashboard → /profile) only the part below the shared (app) layout
 * re-renders, and a boundary that's already showing the current page can't
 * show a fallback for the next one, so the navigation would block on the
 * auth check instead of appearing instantly.
 */
export function PageSkeleton({ label = "Loading" }: { label?: string }) {
  return (
    <div
      role="status"
      aria-label={label}
      className="mx-auto flex w-full max-w-3xl animate-pulse flex-col gap-6 px-5 py-14 md:px-8 md:py-20"
    >
      <div className="h-3 w-28 rounded-full bg-cream-200" />
      <div className="h-16 w-3/4 rounded-card bg-cream-200" />
      <div className="h-64 rounded-card bg-cream-200" />
    </div>
  );
}
