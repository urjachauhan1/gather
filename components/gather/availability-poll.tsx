"use client";

import { useState } from "react";
import { DateBadge } from "@/components/ui/date-badge";
import { SegmentedControl, type SegmentOption } from "@/components/ui/segmented-control";
import { Sticker } from "@/components/ui/sticker";
import { dateOptions, groupSize, type Answer } from "@/lib/mock/date-poll";
import { bestFitDate } from "@/lib/utils/best-fit";
import { cn } from "@/lib/utils/cn";

const answerOptions: SegmentOption<Answer>[] = [
  { value: "yes", label: "Yes", icon: <Dot className="bg-success-700" /> },
  { value: "maybe", label: "Maybe", icon: <Dot className="bg-warning-700" /> },
  { value: "no", label: "No", icon: <Dot className="bg-ink-400" /> },
];

function Dot({ className }: { className: string }) {
  return <span aria-hidden="true" className={cn("size-2 rounded-full", className)} />;
}

const shortDate = new Intl.DateTimeFormat("en-US", {
  weekday: "short",
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});

/**
 * A working "When are you free?" poll on sample data: answer each date and
 * watch "Best fit" move. Answers live only in this component's state — the
 * real, saved version arrives in Milestone 6.
 */
export function AvailabilityPoll() {
  const [answers, setAnswers] = useState<Partial<Record<string, Answer>>>({});

  const tallies = dateOptions.map((option) => {
    const mine = answers[option.id];
    return {
      ...option,
      yes: option.friends.yes + (mine === "yes" ? 1 : 0),
      maybe: option.friends.maybe + (mine === "maybe" ? 1 : 0),
    };
  });
  // dateOptions is never empty, so there's always a best fit.
  const best = bestFitDate(tallies)!;
  const answered = Object.keys(answers).length;

  return (
    <div className="flex flex-col gap-4">
      <ul className="flex flex-col gap-3">
        {tallies.map((option) => {
          const isBest = option.id === best.id;
          return (
            <li
              key={option.id}
              className={cn(
                "relative flex flex-col gap-4 rounded-card p-4 shadow-paper transition duration-300 ease-gentle md:flex-row md:items-center md:p-5",
                isBest ? "bg-sage-200" : "bg-cream-50",
              )}
            >
              <div className="flex flex-1 items-center gap-4">
                <DateBadge date={option.date} size="sm" />
                <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                  <p className="flex flex-wrap items-center gap-2 font-semibold">
                    {option.label} · {option.time}
                    {isBest && (
                      <Sticker
                        key={best.id}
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
                    {option.yes} yes · {option.maybe} maybe · out of {groupSize}
                  </p>
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-full max-w-56 overflow-hidden rounded-full bg-cream-200"
                  >
                    <span
                      className="block h-full rounded-full bg-coral-600 transition-[width] duration-300 ease-gentle"
                      style={{ width: `${(option.yes / groupSize) * 100}%` }}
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

      <p
        aria-live="polite"
        className="rounded-card bg-ink-900 px-5 py-3 text-small text-cream-50 md:rounded-full"
      >
        You’ve answered {answered} of {dateOptions.length}.{" "}
        <span className="font-semibold">
          Best fit: {shortDate.format(new Date(`${best.date}T00:00:00Z`))} ({best.yes} yes)
        </span>
      </p>
    </div>
  );
}
