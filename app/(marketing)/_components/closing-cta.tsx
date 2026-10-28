import { PlusBurst, Sparkle } from "@/components/shapes/shapes";
import { ButtonLink } from "@/components/ui/button-link";
import { ArrowRightIcon } from "@/components/ui/icons";
import { Sticker } from "@/components/ui/sticker";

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
            Take the demo for a spin. It’s full of sample plans, so you can see how Gather feels
            before accounts arrive.
          </p>
          <ButtonLink href="/dashboard" variant="soft" size="lg">
            Start a Gather
            <ArrowRightIcon className="size-4.5" />
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
