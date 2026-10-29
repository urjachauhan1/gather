import Link from "next/link";
import { ButtonLink } from "@/components/ui/button-link";
import { Sticker } from "@/components/ui/sticker";
import { Wordmark } from "@/components/ui/wordmark";

/**
 * Header for the public demo. Deliberately not the signed-in app nav: the demo
 * never touches the session, so it stays fully static and can't mix sample
 * data with anyone's account.
 */
export function DemoNav() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-cream-100">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-5 py-3 md:px-8">
        <div className="flex items-center gap-3">
          <Link href="/" aria-label="Gather home" className="rounded-xl">
            <Wordmark />
          </Link>
          <span className="hidden sm:block">
            <Sticker tone="lavender" tilt={-3} size="sm" wiggle={false} className="uppercase">
              Demo
            </Sticker>
          </span>
        </div>
        <div className="flex items-center gap-1 sm:gap-2">
          <ButtonLink href="/login" variant="ghost" size="sm">
            Log in
          </ButtonLink>
          <ButtonLink href="/signup" size="sm">
            Sign up
          </ButtonLink>
        </div>
      </div>
    </header>
  );
}
