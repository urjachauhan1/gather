"use client";

import { useState } from "react";
import { Button, type ButtonSize, type ButtonVariant } from "@/components/ui/button";
import { coverTones, toneClasses, type CoverTone } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { SegmentedControl, type SegmentOption } from "@/components/ui/segmented-control";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils/cn";
import { EventCard, type EventStatus } from "./event-card";

const statusOptions: SegmentOption<EventStatus>[] = [
  { value: "upcoming", label: "Upcoming" },
  { value: "planning", label: "Planning" },
  { value: "confirmed", label: "Confirmed" },
];

const toneOptions: SegmentOption<CoverTone>[] = coverTones.map((tone) => ({
  value: tone,
  label: tone[0].toUpperCase() + tone.slice(1),
  icon: (
    <span
      aria-hidden="true"
      className={cn("size-3.5 rounded-full ring-1 ring-ink-400", toneClasses[tone])}
    />
  ),
}));

const cardContent: Record<EventStatus, { title: string; detail: string }> = {
  upcoming: { title: "Friday dinner club", detail: "7 friends · 7:30 PM · Lula’s Café" },
  planning: { title: "Weekend getaway", detail: "Pick your favorite date" },
  confirmed: { title: "Sunday hike", detail: "Mt. Tam · 9:00 AM · bring snacks" },
};

/** Switch a Gather card between statuses and cover colors. */
export function CardStudio() {
  const [status, setStatus] = useState<EventStatus>("planning");
  const [tone, setTone] = useState<CoverTone>("lavender");

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
      <div className="flex flex-col gap-6">
        <SegmentedControl
          legend="Status"
          options={statusOptions}
          value={status}
          onChange={setStatus}
        />
        <SegmentedControl
          legend="Cover color"
          options={toneOptions}
          value={tone}
          onChange={setTone}
        />
      </div>
      <div className="rounded-sheet bg-cream-200 p-4 md:p-8">
        <EventCard
          key={status}
          status={status}
          tone={tone}
          date="2026-11-13"
          className="animate-rise"
          {...cardContent[status]}
        />
      </div>
    </div>
  );
}

const variantOptions: SegmentOption<ButtonVariant>[] = [
  { value: "primary", label: "Primary" },
  { value: "secondary", label: "Secondary" },
  { value: "soft", label: "Soft" },
  { value: "ghost", label: "Ghost" },
  { value: "destructive", label: "Destructive" },
];

const sizeOptions: SegmentOption<ButtonSize>[] = [
  { value: "sm", label: "Small" },
  { value: "md", label: "Medium" },
  { value: "lg", label: "Large" },
];

/** Try every button variant, size, and state. */
export function ButtonLab() {
  const [variant, setVariant] = useState<ButtonVariant>("primary");
  const [size, setSize] = useState<ButtonSize>("md");
  const [loading, setLoading] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [clicks, setClicks] = useState(0);

  return (
    <div className="grid items-start gap-8 lg:grid-cols-2">
      <div className="flex flex-col gap-6">
        <SegmentedControl
          legend="Variant"
          options={variantOptions}
          value={variant}
          onChange={setVariant}
        />
        <SegmentedControl legend="Size" options={sizeOptions} value={size} onChange={setSize} />
        <div className="flex flex-wrap gap-x-6">
          <Switch label="Loading" checked={loading} onChange={setLoading} />
          <Switch label="Disabled" checked={disabled} onChange={setDisabled} />
        </div>
      </div>
      <div className="flex min-h-56 flex-col items-center justify-center gap-4 rounded-sheet bg-butter-200 p-8">
        <Button
          variant={variant}
          size={size}
          loading={loading}
          disabled={disabled}
          onClick={() => setClicks((n) => n + 1)}
        >
          {loading ? "Saving…" : "Start a Gather"}
        </Button>
        <p aria-live="polite" className="text-small">
          Clicked {clicks} {clicks === 1 ? "time" : "times"}
        </p>
      </div>
    </div>
  );
}

const maxTitle = 40;

/** A live-validated title field: error, success, and disabled states. */
export function InputLab() {
  const [value, setValue] = useState("");
  const [touched, setTouched] = useState(false);
  const [disabled, setDisabled] = useState(false);

  const trimmed = value.trim();
  const error = !touched
    ? undefined
    : trimmed.length === 0
      ? "Give your Gather a name so friends know what it is."
      : trimmed.length > maxTitle
        ? `Keep it under ${maxTitle} characters.`
        : undefined;
  const success = touched && !error ? "Love it. That’s a plan." : undefined;

  return (
    <div className="grid items-start gap-8 lg:grid-cols-2">
      <div className="flex flex-col gap-4">
        <Input
          id="playground-title"
          label="Name your Gather"
          placeholder="Taco Tuesday, but on Friday"
          value={value}
          disabled={disabled}
          onChange={(event) => {
            setValue(event.target.value);
            setTouched(true);
          }}
          onBlur={() => setTouched(true)}
          hint="Short and sweet works best."
          error={error}
          success={success}
          aside={
            <span
              className={cn(
                "text-small",
                trimmed.length > maxTitle ? "text-danger-700" : "text-ink-600",
              )}
            >
              {trimmed.length}/{maxTitle}
            </span>
          }
        />
        <Switch label="Disabled" checked={disabled} onChange={setDisabled} />
      </div>
      <div className="flex flex-col gap-3 rounded-sheet bg-lavender-200 p-6 md:p-8">
        <p className="text-eyebrow uppercase">Live preview</p>
        <p className="font-display text-h1 break-words">
          {trimmed || <span className="text-ink-600 italic">Untitled plan</span>}
        </p>
      </div>
    </div>
  );
}
