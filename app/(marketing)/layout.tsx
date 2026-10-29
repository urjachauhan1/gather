import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { HeaderActions } from "@/components/marketing/auth-ctas";

/** Public pages: site header with mobile menu, then the page, then the footer. */
export default function MarketingLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="flex flex-1 flex-col">
      <SiteHeader actions={<HeaderActions />} mobileActions={<HeaderActions stacked />} />
      <main id="main" className="flex-1 overflow-x-clip">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
