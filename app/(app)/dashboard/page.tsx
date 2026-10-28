import type { Metadata } from "next";
import { getDashboardDemo } from "@/lib/mock/gatherings";
import { DashboardView } from "./_components/dashboard-view";

export const metadata: Metadata = { title: "Dashboard" };

/**
 * Server Component: loads the data, then hands it to the interactive view.
 * In Milestone 4, getDashboardDemo() becomes a real data-access call that
 * returns the same shape, and this page doesn't need to change.
 */
export default function DashboardPage() {
  const data = getDashboardDemo();
  return <DashboardView data={data} />;
}
