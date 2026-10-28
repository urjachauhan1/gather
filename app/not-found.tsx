import Link from "next/link";
import { PlusBurst, Sparkle } from "@/components/shapes/shapes";
import { ButtonLink } from "@/components/ui/button-link";
import { Sticker } from "@/components/ui/sticker";
import { Wordmark } from "@/components/ui/wordmark";

/** Branded 404 for unknown routes and for notFound() calls. */
export default function NotFound() {
  return (
    <div className="flex flex-1 flex-col">
      <header className="mx-auto w-full max-w-6xl px-5 py-4 md:px-8">
        <Link href="/" aria-label="Gather home" className="inline-block rounded-xl">
          <Wordmark />
        </Link>
      </header>
      <main
        id="main"
        className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-start justify-center gap-6 px-5 py-16 md:px-8"
      >
        <p className="relative font-display text-mega text-coral-600 italic">
          4
          <PlusBurst className="mx-[0.04em] inline-block size-[0.75em] -rotate-12 align-[-0.05em]" />
          4
          <Sticker
            tone="lavender"
            tilt={6}
            className="absolute -top-6 right-0 uppercase md:-top-2 md:-right-24"
          >
            Oops
          </Sticker>
        </p>
        <h1 className="font-display text-display">This page wandered off.</h1>
        <p className="max-w-[44ch] text-h3 font-normal text-ink-600">
          The link might be old, or the plan moved. Let’s get you somewhere useful.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <ButtonLink href="/">Go home</ButtonLink>
          <ButtonLink href="/dashboard" variant="ghost">
            Open the demo
          </ButtonLink>
        </div>
        <Sparkle className="size-6 self-end" />
      </main>
    </div>
  );
}
