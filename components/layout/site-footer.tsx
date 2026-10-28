import Link from "next/link";
import { Sparkle } from "@/components/shapes/shapes";
import { Wordmark } from "@/components/ui/wordmark";

const columns = [
  {
    title: "Explore",
    links: [
      { href: "/#how", label: "How it works" },
      { href: "/#peek", label: "Peek inside" },
      { href: "/dashboard", label: "Demo dashboard" },
    ],
  },
  {
    title: "Coming soon",
    links: [
      { href: "/signup", label: "Create an account" },
      { href: "/login", label: "Log in" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="mt-auto px-3 pb-3 md:px-4 md:pb-4">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 overflow-hidden rounded-sheet bg-ink-900 px-6 pt-12 pb-8 text-cream-50 md:px-12 md:pt-16">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div className="flex flex-col gap-4">
            <Link href="/" aria-label="Gather home" className="self-start rounded-xl">
              <Wordmark />
            </Link>
            <p className="max-w-xs text-cream-200">
              Turn “we should hang out sometime” into plans your friends actually show up to.
            </p>
          </div>
          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title} className="flex flex-col gap-3">
              <p className="text-eyebrow text-butter-200 uppercase">{column.title}</p>
              <ul className="flex flex-col gap-1">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex min-h-11 items-center text-cream-50 underline-offset-4 hover:underline"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <p
          aria-hidden="true"
          className="font-display text-mega leading-[0.85] font-semibold tracking-tight text-cream-50"
        >
          Less planning. <span className="text-coral-400 italic">More living.</span>
        </p>

        <div className="flex flex-col gap-2 border-t border-ink-600 pt-6 text-small text-cream-200 md:flex-row md:items-center md:justify-between">
          <p className="flex items-center gap-2">
            <Sparkle tone="butter" className="size-3.5" />A portfolio project — the dashboard runs
            on sample data for now.
          </p>
          <p>© 2026 Gather</p>
        </div>
      </div>
    </footer>
  );
}
