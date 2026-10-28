import { PlusBurst, Sparkle } from "@/components/shapes/shapes";
import { ButtonLink } from "@/components/ui/button-link";
import { ArrowRightIcon } from "@/components/ui/icons";
import { Sticker } from "@/components/ui/sticker";
import { HeroCollage } from "./hero-collage";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="mx-auto w-full max-w-6xl px-5 pt-10 pb-16 md:px-8 md:pt-16 lg:pb-24"
    >
      <Sticker tone="lavender" tilt={-3} size="sm" className="uppercase">
        Less planning. More living.
      </Sticker>

      <h1 id="hero-title" className="mt-6 font-display text-mega">
        From “we should”
        <span className="block font-normal text-coral-600 italic">
          to we did.
          <PlusBurst className="ml-[0.12em] inline-block size-[0.62em] animate-float align-[-0.04em]" />
        </span>
      </h1>

      <div className="mt-10 grid items-start gap-12 lg:mt-4 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">
        <div className="flex flex-col gap-7 lg:pt-28">
          <p className="max-w-[34ch] text-h3 font-normal text-ink-600">
            Gather turns group-chat maybes into real plans. Propose a few dates, let friends answer
            in a tap, and lock it in. No 40-message threads.
          </p>
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <ButtonLink href="/dashboard" size="lg">
                Start a Gather
                <ArrowRightIcon className="size-4.5" />
              </ButtonLink>
              <ButtonLink href="#how" variant="ghost" size="lg">
                See how it works
              </ButtonLink>
            </div>
            <p className="flex items-center gap-2 text-small text-ink-600">
              <Sparkle className="size-3.5" />
              Opens a demo with sample plans. No sign-up needed.
            </p>
          </div>
        </div>
        <HeroCollage className="lg:-mt-24" />
      </div>
    </section>
  );
}
