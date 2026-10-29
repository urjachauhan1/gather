import "server-only";
import type { DashboardData } from "@/types/gathering";
import type { CurrentUser } from "./auth";

/**
 * The signed-in user's dashboard. Gathers can't be created until the database
 * (Milestone 3) and the create flow (Milestone 4) exist, so every real account
 * is honestly empty for now — sample data lives only in the public demo.
 * Milestone 4 replaces the empty lists with queries scoped to this user.
 */
export async function getDashboard(user: CurrentUser): Promise<DashboardData> {
  return {
    user: { name: user.displayName, color: user.color },
    invited: [],
    upcoming: [],
    planning: [],
    past: [],
  };
}
