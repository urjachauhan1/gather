import type { CoverTone } from "@/components/ui/card";
import type { GatheringStage, Person } from "@/types/gathering";

export type { GatheringStage, Person };

// Demo data for Milestone 1. Nothing here touches a database: Milestone 4 replaces
// getDashboardDemo() with a real data-access function that returns the same shape.
// Dates are fixed strings (not "now"-relative) so pages can be prerendered.

export type DemoGathering = {
  id: string;
  title: string;
  stage: GatheringStage;
  cover: CoverTone;
  host: string;
  location: string;
  members: Person[];
  /** Confirmed date (YYYY-MM-DD) and time; absent while still planning. */
  date?: string;
  time?: string;
  /** Planning only: how many dates were proposed and how many members answered. */
  dateOptions?: number;
  responded?: number;
  /** Short sticker label, e.g. "This Friday". */
  sticker: string;
};

export const people = {
  maya: { name: "Maya Lin", color: "blush" },
  jordan: { name: "Jordan Park", color: "sage" },
  sam: { name: "Sam Ortiz", color: "butter" },
  priya: { name: "Priya Rao", color: "lavender" },
  leo: { name: "Leo Chen", color: "sage" },
  ava: { name: "Ava Kim", color: "blush" },
  noah: { name: "Noah Diaz", color: "butter" },
} satisfies Record<string, Person>;

const { maya, jordan, sam, priya, leo, ava, noah } = people;

export const currentUser = maya;

export const demoGatherings: DemoGathering[] = [
  {
    id: "sams-27th",
    title: "Sam’s 27th birthday",
    stage: "invited",
    cover: "blush",
    host: "Sam Ortiz",
    location: "Lula’s Café",
    members: [sam, maya, jordan, priya, leo, ava, noah],
    dateOptions: 3,
    responded: 4,
    sticker: "Needs you",
  },
  {
    id: "game-night",
    title: "Game night at Jordan’s",
    stage: "invited",
    cover: "butter",
    host: "Jordan Park",
    location: "Jordan’s place",
    members: [jordan, maya, leo, noah],
    dateOptions: 2,
    responded: 2,
    sticker: "Needs you",
  },
  {
    id: "friday-dinner-club",
    title: "Friday dinner club",
    stage: "upcoming",
    cover: "lavender",
    host: "Maya Lin",
    location: "Osteria Bianca",
    members: [maya, jordan, sam, priya, leo, ava, noah],
    date: "2026-10-30",
    time: "7:30 PM",
    sticker: "This Friday",
  },
  {
    id: "sunday-hike",
    title: "Sunday hike",
    stage: "upcoming",
    cover: "sage",
    host: "Priya Rao",
    location: "Mt. Tam",
    members: [priya, maya, leo],
    date: "2026-11-01",
    time: "9:00 AM",
    sticker: "It’s on!",
  },
  {
    id: "karaoke",
    title: "Karaoke, obviously",
    stage: "upcoming",
    cover: "blush",
    host: "Ava Kim",
    location: "Neon Box",
    members: [ava, maya, sam, noah, jordan],
    date: "2026-11-14",
    time: "9:00 PM",
    sticker: "In 2 weeks",
  },
  {
    id: "weekend-getaway",
    title: "Weekend getaway",
    stage: "planning",
    cover: "sage",
    host: "Maya Lin",
    location: "Somewhere with a lake",
    members: [maya, priya, ava, leo, jordan, sam],
    dateOptions: 4,
    responded: 5,
    sticker: "5 of 6 voted",
  },
  {
    id: "ramen-crawl",
    title: "Ramen crawl",
    stage: "planning",
    cover: "butter",
    host: "Leo Chen",
    location: "Japantown",
    members: [leo, maya, noah, priya],
    dateOptions: 3,
    responded: 3,
    sticker: "Best fit: Sat",
  },
  {
    id: "pottery-class",
    title: "Pottery class",
    stage: "past",
    cover: "lavender",
    host: "Priya Rao",
    location: "Clay Studio",
    members: [priya, maya, ava],
    date: "2026-10-11",
    time: "2:00 PM",
    sticker: "2 weeks ago",
  },
  {
    id: "beach-day",
    title: "Beach day",
    stage: "past",
    cover: "butter",
    host: "Maya Lin",
    location: "Stinson Beach",
    members: [maya, jordan, sam, noah, leo],
    date: "2026-09-20",
    time: "11:00 AM",
    sticker: "Late summer",
  },
];

/** One line of supporting detail for a Gather card, depending on its stage. */
export function gatheringDetail(gathering: DemoGathering): string {
  switch (gathering.stage) {
    case "invited":
      return `Hosted by ${gathering.host.split(" ")[0]} · ${gathering.dateOptions} dates to pick from`;
    case "planning":
      return `${gathering.responded} of ${gathering.members.length} answered · ${gathering.dateOptions} dates proposed`;
    default:
      return `${gathering.time} · ${gathering.location}`;
  }
}

/** The props a GatherCard needs for a demo Gather. */
export function cardPropsFor(gathering: DemoGathering) {
  return {
    href: `/gatherings/${gathering.id}`,
    stage: gathering.stage,
    tone: gathering.cover,
    title: gathering.title,
    detail: gatheringDetail(gathering),
    people: gathering.members,
    date: gathering.date,
    sticker: gathering.sticker,
  };
}

export function getDemoGathering(id: string): DemoGathering | undefined {
  return demoGatherings.find((gathering) => gathering.id === id);
}

export type DashboardData = {
  user: Person;
  invited: DemoGathering[];
  upcoming: DemoGathering[];
  planning: DemoGathering[];
  past: DemoGathering[];
};

/** Everything the dashboard shows, grouped by stage. */
export function getDashboardDemo(): DashboardData {
  const byStage = (stage: GatheringStage) => demoGatherings.filter((g) => g.stage === stage);
  return {
    user: currentUser,
    invited: byStage("invited"),
    upcoming: byStage("upcoming"),
    planning: byStage("planning"),
    // Newest first (PROJECT_SPEC §3.9a).
    past: byStage("past").sort((a, b) => (b.date ?? "").localeCompare(a.date ?? "")),
  };
}
