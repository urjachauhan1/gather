"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { SegmentedControl, type SegmentOption } from "@/components/ui/segmented-control";
import { Sticker } from "@/components/ui/sticker";
import { cn } from "@/lib/utils/cn";
import { usePrefersReducedMotion } from "./hooks";

/** Stickers wiggle on hover; the button replays the wiggle for touch users. */
export function StickerShake() {
  const [round, setRound] = useState(0);

  return (
    <div className="flex flex-col items-start gap-6">
      <div className="flex flex-wrap items-center gap-3">
        {(
          [
            ["butter", -3, "Best fit"],
            ["coral", 3, "It’s on!"],
            ["lavender", -6, "Good times!"],
            ["sage", 3, "Confirmed"],
          ] as const
        ).map(([tone, tilt, label]) => (
          // Changing the key re-mounts the wrapper, which restarts the animation.
          <span
            key={`${label}-${round}`}
            className={cn("inline-block", round > 0 && "animate-wiggle")}
          >
            <Sticker tone={tone} tilt={tilt}>
              {label}
            </Sticker>
          </span>
        ))}
      </div>
      <Button variant="soft" size="sm" onClick={() => setRound((n) => n + 1)}>
        Shake them
      </Button>
    </div>
  );
}

/** A "like" toggle that responds instantly with a pop. */
export function LikeToggle() {
  const [liked, setLiked] = useState(false);
  const count = 11 + (liked ? 1 : 0);

  return (
    <button
      type="button"
      aria-pressed={liked}
      onClick={() => setLiked((value) => !value)}
      className={cn(
        "inline-flex min-h-12 items-center gap-2 self-start rounded-full px-5 font-semibold shadow-paper transition duration-150 ease-gentle",
        "hover:-translate-y-0.5 hover:shadow-lift active:scale-[0.95]",
        liked ? "bg-coral-100 text-ink-900" : "bg-cream-50 text-ink-900",
      )}
    >
      <svg
        key={String(liked)}
        aria-hidden="true"
        viewBox="0 0 24 24"
        className={cn(
          "size-5 stroke-coral-600",
          liked ? "animate-pop fill-coral-600" : "fill-none",
        )}
        strokeWidth="2"
      >
        <path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2Z" />
      </svg>
      <span>I’m interested</span>
      <span className="rounded-full bg-cream-200 px-2 text-small">{count}</span>
    </button>
  );
}

type Vibe = "brunch" | "hike" | "karaoke";

const vibeOptions: SegmentOption<Vibe>[] = [
  { value: "brunch", label: "Brunch" },
  { value: "hike", label: "Hike" },
  { value: "karaoke", label: "Karaoke" },
];

const vibeCopy: Record<Vibe, { title: string; line: string; tone: string }> = {
  brunch: {
    title: "Slow Sunday brunch",
    line: "Pancakes, gossip, a second coffee.",
    tone: "bg-butter-200",
  },
  hike: { title: "Golden-hour hike", line: "Trail mix, views, zero emails.", tone: "bg-sage-200" },
  karaoke: {
    title: "Karaoke chaos",
    line: "Someone will sing ABBA. It may be you.",
    tone: "bg-lavender-200",
  },
};

/** Content swaps with the same rise transition the main tabs use. */
export function TransitionDemo() {
  const [vibe, setVibe] = useState<Vibe>("brunch");
  const copy = vibeCopy[vibe];

  return (
    <div className="flex flex-col gap-5">
      <SegmentedControl
        legend="Pick a vibe"
        options={vibeOptions}
        value={vibe}
        onChange={setVibe}
      />
      <div className={cn("rounded-card p-6 transition-colors duration-300 ease-gentle", copy.tone)}>
        <div key={vibe} className="animate-rise">
          <p className="font-display text-h2">{copy.title}</p>
          <p className="text-ink-600">{copy.line}</p>
        </div>
      </div>
    </div>
  );
}

const easings = [
  { name: "gentle", className: "ease-gentle", use: "Default for UI: quick start, soft landing." },
  { name: "spring", className: "ease-spring", use: "Playful overshoot for pops and toggles." },
  { name: "linear", className: "ease-linear", use: "For comparison: mechanical, avoid for UI." },
];

/** Plays each easing curve side by side so the difference is visible. */
export function EasingDemo() {
  const [moved, setMoved] = useState(false);

  return (
    <div className="flex flex-col gap-5">
      <ul className="flex flex-col gap-4">
        {easings.map((easing) => (
          <li key={easing.name} className="flex flex-col gap-2">
            <p className="text-small">
              <span className="font-semibold">ease-{easing.name}</span>{" "}
              <span className="text-ink-600">· {easing.use}</span>
            </p>
            <div className="rounded-full bg-cream-200 p-1">
              {/* The wrapper is (track − dot) wide, so translating it 100% lands the dot at the end. */}
              <div
                className={cn(
                  "w-[calc(100%-2rem)] transition-transform duration-700",
                  easing.className,
                  moved && "translate-x-full",
                )}
              >
                <span
                  aria-hidden="true"
                  className="block size-8 rounded-full bg-coral-600 shadow-paper"
                />
              </div>
            </div>
          </li>
        ))}
      </ul>
      <Button
        variant="secondary"
        size="sm"
        className="self-start"
        onClick={() => setMoved((value) => !value)}
      >
        {moved ? "Send them back" : "Play"}
      </Button>
    </div>
  );
}

/** Shows whether the visitor's system has reduced motion turned on. */
export function ReducedMotionStatus() {
  const reduced = usePrefersReducedMotion();

  return (
    <p className="inline-flex flex-wrap items-center gap-2 text-small">
      <span
        aria-hidden="true"
        className={cn("size-2.5 rounded-full", reduced ? "bg-warning-700" : "bg-success-700")}
      />
      Reduced motion is <strong>{reduced ? "on" : "off"}</strong> on this device.
      {reduced
        ? " Animations are replaced with instant state changes."
        : " Turn it on in your OS accessibility settings to see the fallback."}
    </p>
  );
}
