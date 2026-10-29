import type { CoverTone } from "@/components/ui/card";

// Front-end view types for Gathers. Milestone 3 adds the generated database
// types (types/database.ts); the data-access layer will map rows to these.

export type Person = { name: string; color: CoverTone };

/**
 * How a Gather appears to the signed-in person:
 * - invited:  planning, and they haven't answered yet ("Needs your response")
 * - planning: planning, and they've answered or are hosting
 * - upcoming: confirmed, date still ahead
 * - past:     confirmed, date has passed (derived, never stored — PROJECT_SPEC §3.7)
 */
export type GatheringStage = "invited" | "planning" | "upcoming" | "past";

/** What a Gather card and the dashboard need to know about one Gather. */
export type GatheringSummary = {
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

/** Everything the dashboard shows, grouped by stage. */
export type DashboardData = {
  user: Person;
  invited: GatheringSummary[];
  upcoming: GatheringSummary[];
  planning: GatheringSummary[];
  past: GatheringSummary[];
};
