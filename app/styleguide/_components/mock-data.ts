import type { CoverTone } from "@/components/ui/card";

// Fake people and plans for the styleguide demos. Nothing here touches a database.

export const friends: Array<{ name: string; color: CoverTone }> = [
  { name: "Maya Lin", color: "blush" },
  { name: "Jordan Park", color: "sage" },
  { name: "Sam Ortiz", color: "butter" },
  { name: "Priya Rao", color: "lavender" },
  { name: "Leo Chen", color: "sage" },
  { name: "Ava Kim", color: "blush" },
  { name: "Noah Diaz", color: "butter" },
];

export type Answer = "yes" | "maybe" | "no";

export type DateOption = {
  id: string;
  date: string; // YYYY-MM-DD
  label: string;
  time: string;
  /** What the other six friends already said. */
  friends: { yes: number; maybe: number };
};

export const dateOptions: DateOption[] = [
  {
    id: "fri",
    date: "2026-11-13",
    label: "Friday",
    time: "7:30 PM",
    friends: { yes: 3, maybe: 2 },
  },
  {
    id: "sat",
    date: "2026-11-14",
    label: "Saturday",
    time: "11:00 AM",
    friends: { yes: 4, maybe: 1 },
  },
  {
    id: "sun",
    date: "2026-11-15",
    label: "Sunday",
    time: "10:00 AM",
    friends: { yes: 4, maybe: 0 },
  },
  {
    id: "fri2",
    date: "2026-11-20",
    label: "Next Friday",
    time: "8:00 PM",
    friends: { yes: 2, maybe: 3 },
  },
];

export const groupSize = 7; // six friends + you
