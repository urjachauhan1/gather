import { cn } from "@/lib/utils/cn";
import { toneClasses, type CoverTone } from "./card";

type AvatarSize = "sm" | "md" | "lg";

type AvatarProps = {
  name: string;
  color?: CoverTone;
  size?: AvatarSize;
  className?: string;
};

const sizes: Record<AvatarSize, string> = {
  sm: "size-8 text-eyebrow",
  md: "size-10 text-small",
  lg: "size-14 text-body",
};

// Overlap stays small enough that the next avatar never covers the initials.
const overlaps: Record<AvatarSize, string> = {
  sm: "-space-x-1.5",
  md: "-space-x-2",
  lg: "-space-x-3",
};

function initials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

/** Initials on a cover-color circle. The full name is available to screen readers. */
export function Avatar({ name, color = "lavender", size = "md", className }: AvatarProps) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full font-semibold text-ink-900 ring-[3px] ring-cream-50",
        toneClasses[color],
        sizes[size],
        className,
      )}
    >
      <span aria-hidden="true">{initials(name)}</span>
      <span className="sr-only">{name}</span>
    </span>
  );
}

type AvatarStackProps = {
  people: Array<{ name: string; color?: CoverTone }>;
  /** How many avatars to show before collapsing the rest into "+N". */
  max?: number;
  size?: AvatarSize;
  label?: string;
};

export function AvatarStack({ people, max = 4, size = "md", label = "Friends" }: AvatarStackProps) {
  const shown = people.slice(0, max);
  const hidden = people.length - shown.length;

  return (
    <ul aria-label={label} className={cn("flex items-center", overlaps[size])}>
      {shown.map((person) => (
        <li
          key={person.name}
          className="transition-transform duration-150 ease-gentle hover:z-10 hover:-translate-y-1"
        >
          <Avatar name={person.name} color={person.color} size={size} />
        </li>
      ))}
      {hidden > 0 && (
        <li>
          <span
            className={cn(
              "inline-flex items-center justify-center rounded-full bg-ink-900 font-semibold text-cream-50 ring-[3px] ring-cream-50",
              sizes[size],
            )}
          >
            <span aria-hidden="true">+{hidden}</span>
            <span className="sr-only">and {hidden} more</span>
          </span>
        </li>
      )}
    </ul>
  );
}
