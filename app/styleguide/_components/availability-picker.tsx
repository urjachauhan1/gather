"use client";

import { useState } from "react";
import { DateBadge } from "@/components/ui/date-badge";
import { SegmentedControl, type SegmentOption } from "@/components/ui/segmented-control";
import { Sticker } from "@/components/ui/sticker";
import { cn } from "@/lib/utils/cn";
import { dateOptions, groupSize, type Answer, type DateOption } from "./mock-data";

const answerOptions: SegmentOption<Answer>[] = [
  { value: "yes", label: "Yes", icon: <Dot className="bg-success-700" /> },
  { value: "maybe", label: "Maybe", icon: <Dot className="bg-warning-700" /> },
  { value: "no", label: "No", icon: <Dot className="bg-ink-400" /> },
];

function Dot({ className }: { className: string }) {
  return <span aria-hidden="true" className={cn("size-2 rounded-full", className)} />;
}

type Tally = { option: DateOption; yes: number; maybe: number };

function tally(option: DateOption, mine: Answer | undefined): Tally {
  return {
    option,
    yes: option.friends.yes + (mine === "yes" ? 1 : 0),
    maybe: option.friends.maybe + (mine === "maybe" ? 1 : 0),
  };
}

// Most "yes", then most "maybe", then earliest (PROJECT_SPEC §3.4).
// The real, unit-tested version lands in lib/utils during Milestone 6.
function bestFit(tallies: Tally[]): Tally {
  return tallies.reduce((best, t) =>
    t.yes > best.yes || (t.yes === best.yes && t.maybe > best.maybe) ? t : best,
  );
}

const shortDate = new Intl.DateTimeFormat("en-US", {
  weekday: "short",
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});

export function AvailabilityPicker() {
  const [answers, setAnswers] = useState<Partial<Record<string, Answer>>>({});
  const tallies = dateOptions.map((option) => tally(option, answers[option.id]));
  const best = bestFit(tallies);
  const answered = Object.keys(answers).length;

  return (
    <div className="flex flex-col gap-4">
      <ul className="flex flex-col gap-3">
        {tallies.map(({ option, yes, maybe }) => {
          const isBest = option.id === best.option.id;
          return (
            <li
              key={option.id}
              className={cn(
                "relative flex flex-col gap-4 rounded-card p-4 transition duration-300 ease-gentle md:flex-row md:items-center md:p-5",
                isBest ? "bg-sage-200 shadow-paper" : "bg-cream-50 shadow-paper",
              )}
            >
              <div className="flex flex-1 items-center gap-4">
                <DateBadge date={option.date} className="size-14" />
                <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                  <p className="flex flex-wrap items-center gap-2 font-semibold">
                    {option.label} · {option.time}
                    {isBest && (
                      <Sticker
                        key={best.option.id}
                        tone="butter"
                        size="sm"
                        tilt={-3}
                        className="animate-pop"
                      >
                        Best fit
                      </Sticker>
                    )}
                  </p>
                  <p className="text-small text-ink-600">
                    {yes} yes · {maybe} maybe · out of {groupSize}
                  </p>
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-full max-w-56 overflow-hidden rounded-full bg-cream-200"
                  >
                    <span
                      className="block h-full rounded-full bg-coral-600 transition-[width] duration-300 ease-gentle"
                      style={{ width: `${(yes / groupSize) * 100}%` }}
                    />
                  </span>
                </div>
              </div>
              <SegmentedControl
                legend={`Can you make ${option.label}, ${option.time}?`}
                hideLegend
                size="sm"
                options={answerOptions}
                value={answers[option.id] ?? null}
                onChange={(value) => setAnswers((current) => ({ ...current, [option.id]: value }))}
              />
            </li>
          );
        })}
      </ul>

      <p aria-live="polite" className="rounded-full bg-ink-900 px-5 py-3 text-small text-cream-50">
        You’ve answered {answered} of {dateOptions.length}.{" "}
        <span className="font-semibold">
          Best fit: {shortDate.format(new Date(`${best.option.date}T00:00:00Z`))} ({best.yes} yes)
        </span>
      </p>
    </div>
  );
}
