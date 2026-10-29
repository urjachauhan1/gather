import { Suspense } from "react";
import { AccountNav } from "@/components/layout/account-nav";
import { AppNavView } from "@/components/layout/app-nav-view";
import { ToastProvider } from "@/components/ui/toast";

/**
 * The signed-in app shell. Signing in is required for everything under it,
 * enforced per page with requireUser() (lib/dal/auth.ts); proxy.ts adds a
 * fast redirect first. The session is never awaited here at the top of the
 * layout — that would block every page below on it — only inside the
 * Suspense boundary around the nav.
 */
export default function AppLayout({ children }: LayoutProps<"/">) {
  return (
    <ToastProvider>
      <div className="flex flex-1 flex-col">
        <Suspense fallback={<AppNavView pathname={null} user={null} />}>
          <AccountNav />
        </Suspense>
        {/* Bottom padding keeps content clear of the mobile tab bar. */}
        <main id="main" className="flex-1 overflow-x-clip pb-28 md:pb-16">
          {children}
        </main>
      </div>
    </ToastProvider>
  );
}
