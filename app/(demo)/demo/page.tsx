import type { Metadata } from "next";
import { DashboardView } from "@/components/dashboard/dashboard-view";
import { getDashboardDemo } from "@/lib/mock/gatherings";

export const metadata: Metadata = {
  title: "Demo dashboard",
  description: "Explore Gather with sample plans — no account needed.",
};

/** The sample dashboard. Static: built once from mock data, no session involved. */
export default function DemoDashboardPage() {
  return <DashboardView data={getDashboardDemo()} mode="demo" />;
}
