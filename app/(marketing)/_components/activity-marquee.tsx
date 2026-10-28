"use client";

import { useState } from "react";
import { cn } from "@/lib/utils/cn";

const activities = [
  "birthday dinners",
  "game nights",
  "sunrise hikes",
  "karaoke",
  "road trips",
  "ramen crawls",
  "beach days",
  "pottery class",
  "brunch, obviously",
];

/**
 * A tilted ink ribbon of the kinds of plans people make. The list is rendered
 * twice and slid left by half its width for a seamless loop. Anything that
 * moves for more than five seconds needs a pause control (WCAG 2.2.2), so
 * there's a button — and hovering pauses it too. With reduced motion it sits still.
 */
export function ActivityMarquee() {
  const [paused, setPaused] = useState(false);

  const row = activities.map((activity) => (
    <li key={activity} className="flex items-center gap-6 pr-6">
      <span className="font-display text-h2 font-normal whitespace-nowrap italic">{activity}</span>
      <span aria-hidden="true" className="text-h3 text-coral-400">
        ✳
      </span>
    </li>
  ));

  return (
    <section
      aria-label="Things people plan with Gather"
      className="relative -mx-4 -rotate-[1.5deg] py-4"
    >
      <div className="group overflow-hidden bg-ink-900 py-4 text-cream-50 shadow-lift">
        <div
          className={cn(
            "flex w-max animate-marquee group-hover:[animation-play-state:paused]",
            paused && "[animation-play-state:paused]",
          )}
        >
          <ul className="flex">{row}</ul>
          <ul className="flex" aria-hidden="true">
            {row}
          </ul>
        </div>
      </div>
      <button
        type="button"
        aria-pressed={paused}
        onClick={() => setPaused((value) => !value)}
        className="absolute right-6 -bottom-3 inline-flex min-h-11 items-center gap-2 rounded-full bg-cream-50 px-4 text-small font-semibold text-ink-900 shadow-paper md:right-10"
      >
        {/* Constant label + aria-pressed; only the icon changes. */}
        <span aria-hidden="true">{paused ? "▶" : "❚❚"}</span>
        Pause ribbon
      </button>
    </section>
  );
}
