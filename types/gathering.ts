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
