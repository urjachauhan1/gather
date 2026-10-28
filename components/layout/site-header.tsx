"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { ButtonLink } from "@/components/ui/button-link";
import { CloseIcon, MenuIcon } from "@/components/ui/icons";
import { Wordmark } from "@/components/ui/wordmark";

const links = [
  { href: "/#how", label: "How it works" },
  { href: "/#peek", label: "Peek inside" },
  { href: "/dashboard", label: "Demo dashboard" },
];

/** Public site header: wordmark, section links, and a mobile menu. */
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Escape closes the menu and returns focus to the toggle.
  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-cream-100">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 md:px-8">
        <Link href="/" aria-label="Gather home" className="rounded-xl" onClick={close}>
          <Wordmark />
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex min-h-11 items-center rounded-full px-4 font-semibold text-ink-600 transition-colors duration-150 hover:bg-cream-200 hover:text-ink-900"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <ButtonLink href="/login" variant="ghost" size="sm">
            Log in
          </ButtonLink>
          <ButtonLink href="/dashboard" size="sm">
            Try the demo
          </ButtonLink>
        </div>

        <button
          ref={toggleRef}
          type="button"
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setOpen((value) => !value)}
          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-cream-50 px-4 font-semibold shadow-paper transition active:scale-[0.97] md:hidden"
        >
          {open ? <CloseIcon /> : <MenuIcon />}
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <div id={menuId} className="animate-rise border-t border-line px-5 pt-4 pb-8 md:hidden">
          <nav aria-label="Main">
            <ul className="flex flex-col">
              {links.map((link) => (
                <li key={link.href} className="border-b border-line">
                  <Link
                    href={link.href}
                    onClick={close}
                    className="flex min-h-14 items-center font-display text-h2"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-6 flex flex-col gap-3">
            <ButtonLink href="/dashboard" size="lg" onClick={close}>
              Try the demo
            </ButtonLink>
            <ButtonLink href="/login" variant="soft" size="lg" onClick={close}>
              Log in
            </ButtonLink>
          </div>
        </div>
      )}
    </header>
  );
}
