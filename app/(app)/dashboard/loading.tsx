/** Skeleton in the shape of the dashboard, so nothing jumps when it loads (PROJECT_SPEC §9.5). */
export default function DashboardLoading() {
  return (
    <div
      role="status"
      aria-label="Loading your plans"
      className="mx-auto flex w-full max-w-5xl animate-pulse flex-col gap-12 px-5 py-10 md:px-8 md:py-14"
    >
      <div className="flex flex-col gap-4">
        <div className="h-3 w-24 rounded-full bg-cream-200" />
        <div className="h-14 w-3/4 rounded-card bg-cream-200" />
        <div className="h-12 w-52 rounded-full bg-cream-200" />
      </div>
      <div className="h-12 rounded-full bg-cream-200" />
      <div className="grid gap-6 md:grid-cols-2">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="h-60 rounded-card bg-cream-200" />
        ))}
      </div>
    </div>
  );
}
