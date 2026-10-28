import type { ReactNode } from "react";

type SectionHeadingProps = {
  /** id for the h2, so the section can point aria-labelledby at it. */
  id: string;
  number: string;
  title: ReactNode;
  children?: ReactNode;
};

/** Editorial section opener: a big numeral, a serif title, and a short dek. */
export function SectionHeading({ id, number, title, children }: SectionHeadingProps) {
  return (
    <header className="grid gap-4 md:grid-cols-[auto_1fr] md:gap-8">
      <span aria-hidden="true" className="font-display text-h1 text-coral-400 italic">
        {number}
      </span>
      <div className="flex max-w-[60ch] flex-col gap-3">
        <h2 id={id} className="font-display text-display">
          {title}
        </h2>
        {children && <p className="text-ink-600">{children}</p>}
      </div>
    </header>
  );
}

export function Panel({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-20 px-4 py-14 md:gap-28 md:px-8 md:py-20">
      {children}
    </div>
  );
}
