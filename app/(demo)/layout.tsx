import { DemoBanner } from "@/components/layout/demo-banner";
import { DemoNav } from "@/components/layout/demo-nav";
import { ToastProvider } from "@/components/ui/toast";

/**
 * The public demo: sample data only, no sign-in, never reads the session.
 * Kept in its own route group so nothing here can reach account data.
 */
export default function DemoLayout({ children }: LayoutProps<"/">) {
  return (
    <ToastProvider>
      <div className="flex flex-1 flex-col">
        <DemoBanner />
        <DemoNav />
        <main id="main" className="flex-1 overflow-x-clip pb-16">
          {children}
        </main>
      </div>
    </ToastProvider>
  );
}
