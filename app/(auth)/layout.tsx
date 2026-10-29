import Link from "next/link";
import { ButtonLink } from "@/components/ui/button-link";
import { Wordmark } from "@/components/ui/wordmark";

/** Log in and sign up: a slim header, then the page. No footer, fewer distractions. */
export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="flex flex-1 flex-col">
      <header className="border-b border-line">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 md:px-8">
          <Link href="/" aria-label="Gather home" className="rounded-xl">
            <Wordmark />
          </Link>
          <ButtonLink href="/demo" variant="ghost" size="sm">
            Explore the demo
          </ButtonLink>
        </div>
      </header>
      <main id="main" className="flex flex-1 flex-col overflow-x-clip">
        {children}
      </main>
    </div>
  );
}
