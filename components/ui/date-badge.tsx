import { cn } from "@/lib/utils/cn";

type DateBadgeProps = {
  /** Calendar date as YYYY-MM-DD. */
  date: string;
  size?: "sm" | "md";
  className?: string;
};

const sizes = { sm: "size-14", md: "size-16" };

// Format in UTC so a date-only string renders the same day on server and client.
const dayFormat = new Intl.DateTimeFormat("en-US", { day: "2-digit", timeZone: "UTC" });
const monthFormat = new Intl.DateTimeFormat("en-US", { month: "short", timeZone: "UTC" });
const fullFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "full", timeZone: "UTC" });

/** Round "12 / OCT" date stamp used on event cards (inspired by event-app date chips). */
export function DateBadge({ date, size = "md", className }: DateBadgeProps) {
  const value = new Date(`${date}T00:00:00Z`);

  return (
    <time
      dateTime={date}
      className={cn(
        sizes[size],
        "inline-flex shrink-0 flex-col items-center justify-center rounded-full bg-cream-50 text-ink-900 shadow-paper",
        className,
      )}
    >
      <span aria-hidden="true" className="font-display text-h3 leading-none font-semibold">
        {dayFormat.format(value)}
      </span>
      <span aria-hidden="true" className="text-eyebrow uppercase">
        {monthFormat.format(value)}
      </span>
      <span className="sr-only">{fullFormat.format(value)}</span>
    </time>
  );
}
