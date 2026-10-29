import Link from "next/link";
import type { ComponentType, SVGProps } from "react";
import { Avatar } from "@/components/ui/avatar";
import { ButtonLink } from "@/components/ui/button-link";
import { ArchiveIcon, HomeIcon, PlusIcon, UserIcon } from "@/components/ui/icons";
import { Wordmark } from "@/components/ui/wordmark";
import { cn } from "@/lib/utils/cn";
import type { Person } from "@/types/gathering";

// The in-app navigation markup. It takes the current pathname as a prop so it
// can render without one (pathname = null) while the real value is loading;
// see app-nav.tsx for why.

type NavItem = {
  href: string;
  label: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  isActive: (pathname: string) => boolean;
};

const home: NavItem = {
  href: "/dashboard",
  label: "Home",
  icon: HomeIcon,
  isActive: (p) => p === "/dashboard",
};
const past: NavItem = {
  href: "/past",
  label: "Past",
  icon: ArchiveIcon,
  isActive: (p) => p.startsWith("/past"),
};
const create: NavItem = {
  href: "/gatherings/new",
  label: "New",
  icon: PlusIcon,
  isActive: (p) => p === "/gatherings/new",
};
const profile: NavItem = {
  href: "/profile",
  label: "Profile",
  icon: UserIcon,
  isActive: (p) => p.startsWith("/profile"),
};

// user is null while the session is still loading (the Suspense fallback).
type AppNavViewProps = { pathname: string | null; user: Person | null };

/** Desktop: slim top bar. Mobile: top bar with logo + a bottom tab bar (PROJECT_SPEC §2.3). */
export function AppNavView({ pathname, user }: AppNavViewProps) {
  const current = (item: NavItem) =>
    pathname !== null && item.isActive(pathname) ? "page" : undefined;

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line bg-cream-100">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-3 md:px-8">
          <Link href="/dashboard" aria-label="Gather dashboard" className="rounded-xl">
            <Wordmark />
          </Link>

          <nav aria-label="App" className="hidden md:block">
            <ul className="flex items-center gap-1">
              {[home, past].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={current(item)}
                    className="inline-flex min-h-11 items-center gap-2 rounded-full px-4 font-semibold text-ink-600 transition-colors duration-150 hover:bg-cream-200 hover:text-ink-900 aria-[current=page]:bg-ink-900 aria-[current=page]:text-cream-50"
                  >
                    <item.icon className="size-4.5" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            {/* The wrapper owns visibility: ButtonLink's own inline-flex would override "hidden". */}
            <span className="hidden md:block">
              <ButtonLink href={create.href} size="sm">
                <PlusIcon className="size-4" />
                New Gather
              </ButtonLink>
            </span>
            <Link
              href={profile.href}
              aria-current={current(profile)}
              className="rounded-full transition-transform duration-150 hover:-translate-y-0.5 aria-[current=page]:ring-2 aria-[current=page]:ring-coral-600"
            >
              {user ? (
                <Avatar name={user.name} color={user.color} />
              ) : (
                <span
                  aria-hidden="true"
                  className="block size-10 animate-pulse rounded-full bg-cream-200"
                />
              )}
              <span className="sr-only">Your profile</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile tab bar */}
      <nav
        aria-label="App"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-cream-50 pb-[env(safe-area-inset-bottom)] md:hidden"
      >
        <ul className="mx-auto grid max-w-md grid-cols-3 items-end px-4">
          {[home, create, profile].map((item) => {
            const isCreate = item === create;
            return (
              <li key={item.href} className="flex justify-center">
                <Link
                  href={item.href}
                  aria-current={current(item)}
                  className="group flex min-h-16 min-w-16 flex-col items-center justify-center gap-1 text-small font-semibold text-ink-600 aria-[current=page]:text-ink-900"
                >
                  <span
                    className={cn(
                      "inline-flex items-center justify-center rounded-full transition duration-150 ease-gentle group-active:scale-95",
                      isCreate
                        ? "-mt-7 size-14 bg-coral-600 text-white shadow-lift"
                        : "size-9 group-aria-[current=page]:bg-ink-900 group-aria-[current=page]:text-cream-50",
                    )}
                  >
                    <item.icon className={isCreate ? "size-6" : "size-5"} />
                  </span>
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
