import Link from "next/link";
import { Sparkle } from "@/components/shapes/shapes";

/** Makes it obvious the app is a demo with sample data until accounts arrive. */
export function DemoBanner() {
  return (
    <div className="bg-butter-200 text-ink-900">
      <p className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-2 gap-y-1 px-5 py-2.5 text-small md:px-8">
        <Sparkle className="size-4" />
        <span>
          <strong>You’re exploring a demo.</strong> These are sample plans, and nothing you do here
          is saved yet.
        </span>
        <Link href="/" className="font-semibold underline underline-offset-4 hover:text-coral-700">
          Back to home
        </Link>
      </p>
    </div>
  );
}
