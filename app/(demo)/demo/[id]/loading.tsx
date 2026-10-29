/**
 * Also the Suspense boundary for sample ids that weren’t prerendered:
 * with Cache Components, reading their params waits until request time.
 */
export default function DemoGatheringLoading() {
  return (
    <div
      role="status"
      aria-label="Loading this sample Gather"
      className="mx-auto flex w-full max-w-3xl animate-pulse flex-col gap-6 px-5 py-14 md:px-8 md:py-20"
    >
      <div className="h-80 rounded-card bg-cream-200" />
      <div className="mx-auto h-60 w-full max-w-md rounded-card bg-cream-200" />
    </div>
  );
}
