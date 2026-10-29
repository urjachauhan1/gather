import { PlusBurst, Sparkle } from "@/components/shapes/shapes";
import Link from "next/link";
import { Sticker } from "@/components/ui/sticker";
import { PrimaryCta } from "@/components/marketing/auth-ctas";

export function ClosingCta() {
  return (
    <section
      aria-labelledby="cta-title"
      className="mx-auto w-full max-w-6xl px-5 pb-20 md:px-8 md:pb-28"
    >
      <div className="relative overflow-hidden rounded-sheet bg-coral-600 px-6 py-14 text-white md:px-14 md:py-20">
        <PlusBurst className="absolute -top-10 -right-10 size-48 opacity-90 md:size-64" />
        <Sparkle tone="butter" className="absolute bottom-10 left-[55%] size-8 animate-float" />
        <div className="relative flex max-w-2xl flex-col items-start gap-6">
          <Sticker tone="butter" tilt={-3} size="sm" className="uppercase">
            Your move
          </Sticker>
          <h2 id="cta-title" className="font-display text-display">
            Your next plan is <span className="italic">one link</span> away.
          </h2>
          <p className="max-w-[44ch] text-h3 font-normal">
            Create a free account and start your first plan, or take the demo for a spin with sample
            plans first.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <PrimaryCta variant="soft" />
            <Link
              href="/demo"
              className="inline-flex min-h-14 items-center px-4 font-semibold text-white underline underline-offset-4 hover:no-underline"
            >
              Explore the demo
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
