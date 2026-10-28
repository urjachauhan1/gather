"use client";

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

export type TabItem = {
  id: string;
  label: string;
  panel: ReactNode;
};

type TabsProps = {
  /** Accessible name for the tab list. */
  label: string;
  items: TabItem[];
  /** Content shown in the sticky bar above the tabs (e.g. a logo). */
  header?: ReactNode;
  className?: string;
};

/**
 * Accessible tabs following the WAI-ARIA tabs pattern:
 * - Arrow keys move between tabs (Home/End jump to the ends), activating as they go.
 * - Only the selected tab is in the Tab order (roving tabindex).
 * - The panel re-mounts on change so it plays the "rise" entrance animation.
 */
export function Tabs({ label, items, header, className }: TabsProps) {
  const [activeId, setActiveId] = useState(items[0]?.id);
  const baseId = useId();
  const tabRefs = useRef(new Map<string, HTMLButtonElement>());
  const panelRef = useRef<HTMLDivElement>(null);
  const active = items.find((item) => item.id === activeId) ?? items[0];

  function select(id: string, { focus = false } = {}) {
    setActiveId(id);
    const tab = tabRefs.current.get(id);
    if (focus) tab?.focus();
    tab?.scrollIntoView({ block: "nearest", inline: "nearest" });

    // If the reader has scrolled past the top of the panel, bring it back into view.
    const panel = panelRef.current;
    if (panel && panel.getBoundingClientRect().top < 0) {
      panel.scrollIntoView({ block: "start" });
    }
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const index = items.findIndex((item) => item.id === active.id);
    const last = items.length - 1;
    const next =
      event.key === "ArrowRight"
        ? index === last
          ? 0
          : index + 1
        : event.key === "ArrowLeft"
          ? index === 0
            ? last
            : index - 1
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? last
              : null;

    if (next === null) return;
    event.preventDefault();
    select(items[next].id, { focus: true });
  }

  const tabId = (id: string) => `${baseId}-tab-${id}`;
  const panelId = (id: string) => `${baseId}-panel-${id}`;

  return (
    <div className={className}>
      <div className="sticky top-0 z-30 border-b border-line bg-cream-100">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 pt-4 pb-3 md:px-8">
          {header}
          <div
            role="tablist"
            aria-label={label}
            onKeyDown={onKeyDown}
            className="-mx-4 flex gap-1.5 overflow-x-auto px-4 pb-1 [scrollbar-width:none] md:mx-0 md:px-0"
          >
            {items.map((item) => {
              const selected = item.id === active.id;
              return (
                <button
                  key={item.id}
                  ref={(node) => {
                    if (node) tabRefs.current.set(item.id, node);
                    else tabRefs.current.delete(item.id);
                  }}
                  type="button"
                  role="tab"
                  id={tabId(item.id)}
                  aria-selected={selected}
                  aria-controls={panelId(item.id)}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => select(item.id)}
                  className={cn(
                    "min-h-11 shrink-0 rounded-full px-4 text-small font-semibold transition duration-200 ease-gentle md:px-5 md:text-body",
                    selected
                      ? "bg-ink-900 text-cream-50 shadow-paper"
                      : "text-ink-600 hover:bg-cream-200 hover:text-ink-900 active:scale-[0.97]",
                  )}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div
        ref={panelRef}
        key={active.id}
        role="tabpanel"
        id={panelId(active.id)}
        aria-labelledby={tabId(active.id)}
        tabIndex={0}
        className="scroll-mt-40 animate-rise focus-visible:outline-offset-[-2px]"
      >
        {active.panel}
      </div>
    </div>
  );
}
