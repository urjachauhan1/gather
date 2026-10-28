import { Suspense } from "react";
import { AppNav } from "@/components/layout/app-nav";
import { AppNavView } from "@/components/layout/app-nav-view";
import { DemoBanner } from "@/components/layout/demo-banner";
import { ToastProvider } from "@/components/ui/toast";
import { currentUser } from "@/lib/mock/gatherings";

/**
 * The signed-in app shell. In Milestone 2 this layout also becomes the
 * auth boundary; for now it shows the demo banner and sample user.
 */
export default function AppLayout({ children }: LayoutProps<"/">) {
  return (
    <ToastProvider>
      <div className="flex flex-1 flex-col">
        <DemoBanner />
        <Suspense fallback={<AppNavView pathname={null} user={currentUser} />}>
          <AppNav user={currentUser} />
        </Suspense>
        {/* Bottom padding keeps content clear of the mobile tab bar. */}
        <main id="main" className="flex-1 overflow-x-clip pb-28 md:pb-16">
          {children}
        </main>
      </div>
    </ToastProvider>
  );
}
