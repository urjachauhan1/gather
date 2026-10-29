import type { Metadata } from "next";
import { DashboardView } from "@/components/dashboard/dashboard-view";
import { requireUser } from "@/lib/dal/auth";
import { getDashboard } from "@/lib/dal/dashboard";

export const metadata: Metadata = { title: "Dashboard" };

/**
 * The signed-in dashboard. requireUser() checks the session on the server
 * (redirecting to log in if there isn't one); loading.tsx is the Suspense
 * boundary that lets that request-time check stream in.
 */
export default async function DashboardPage() {
  const user = await requireUser("/dashboard");
  const data = await getDashboard(user);
  return <DashboardView data={data} mode="account" />;
}
