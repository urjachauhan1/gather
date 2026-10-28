import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Sticker } from "@/components/ui/sticker";
import { Tabs } from "@/components/ui/tabs";
import { Wordmark } from "@/components/ui/wordmark";
import { ColorsTypePanel } from "./_components/colors-type-panel";
import { ComponentsPanel } from "./_components/components-panel";
import { MotionPanel } from "./_components/motion-panel";
import { OverviewPanel } from "./_components/overview-panel";
import { PlaygroundPanel } from "./_components/playground-panel";

export const metadata: Metadata = {
  title: "Design playground | Gather",
  robots: { index: false },
};

/**
 * The page itself is a Server Component: each panel renders on the server and
 * is handed to the client-side <Tabs> as a prop. Only the interactive pieces
 * (tabs, playground controls, motion demos) ship JavaScript to the browser.
 */
export default function StyleguidePage() {
  // Development-only route: production visitors get a 404.
  if (process.env.NODE_ENV === "production") notFound();

  return (
    <main className="flex-1 overflow-x-clip pb-16">
      <Tabs
        label="Design playground sections"
        header={
          <div className="flex items-center justify-between gap-3">
            <Link href="/" aria-label="Gather home" className="rounded-xl">
              <Wordmark />
            </Link>
            <Sticker
              tone="butter"
              tilt={0}
              wiggle={false}
              className="max-sm:px-3 max-sm:text-eyebrow"
            >
              Design playground
              <span aria-hidden="true">✳</span>
            </Sticker>
          </div>
        }
        items={[
          { id: "overview", label: "Overview", panel: <OverviewPanel /> },
          { id: "colors-type", label: "Colors & Type", panel: <ColorsTypePanel /> },
          { id: "components", label: "Components", panel: <ComponentsPanel /> },
          { id: "motion", label: "Motion", panel: <MotionPanel /> },
          { id: "playground", label: "Playground", panel: <PlaygroundPanel /> },
        ]}
      />
    </main>
  );
}
