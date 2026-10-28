import { Card } from "@/components/ui/card";
import { Sticker } from "@/components/ui/sticker";
import { Panel, SectionHeading } from "./section-heading";
import { ColorPairing, ColorSwatch } from "./token-swatches";

// Token names only — HEX values are read from globals.css at runtime.
const palette: Array<{
  name: string;
  note: string;
  grid: string;
  swatches: Array<{ token: string; use: string; dark?: boolean }>;
}> = [
  {
    name: "Cover colors",
    note: "Each Gather gets one. Always paired with ink text.",
    grid: "grid-cols-2 lg:grid-cols-4",
    swatches: [
      { token: "lavender-200", use: "Cover · “Maybe”" },
      { token: "sage-200", use: "Cover · “Yes”, success" },
      { token: "butter-200", use: "Cover · highlights" },
      { token: "blush-200", use: "Cover" },
    ],
  },
  {
    name: "Coral accent",
    note: "The one color that means “do this.”",
    grid: "grid-cols-2 lg:grid-cols-4",
    swatches: [
      { token: "coral-600", use: "Buttons, links, focus", dark: true },
      { token: "coral-700", use: "Hover / pressed", dark: true },
      { token: "coral-400", use: "Decorative only" },
      { token: "coral-100", use: "Soft selected fills" },
    ],
  },
  {
    name: "Paper & ink",
    note: "The quiet foundation everything sits on.",
    grid: "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4",
    swatches: [
      { token: "cream-100", use: "Page background" },
      { token: "cream-50", use: "Cards, inputs" },
      { token: "cream-200", use: "Fills, hovers" },
      { token: "line", use: "Dividers" },
      { token: "ink-900", use: "Primary text", dark: true },
      { token: "ink-600", use: "Secondary text", dark: true },
      { token: "ink-400", use: "Disabled, input borders", dark: true },
    ],
  },
  {
    name: "Feedback",
    note: "Always with an icon and words, never color alone.",
    grid: "grid-cols-2 sm:grid-cols-3",
    swatches: [
      { token: "success-700", use: "Success", dark: true },
      { token: "warning-700", use: "Warning", dark: true },
      { token: "danger-700", use: "Errors, destructive", dark: true },
    ],
  },
];

const pairings = [
  {
    background: "lavender-200",
    foreground: "ink-900",
    title: "Friday dinner club",
    note: "Cover card text",
  },
  { background: "coral-600", foreground: "white", title: "Start a Gather", note: "Primary button" },
  {
    background: "ink-900",
    foreground: "cream-50",
    title: "Vote now",
    note: "Secondary button, toasts",
  },
  {
    background: "cream-100",
    foreground: "ink-600",
    title: "7 friends · 7:30 PM",
    note: "Secondary text",
  },
  {
    background: "sage-200",
    foreground: "ink-600",
    title: "Pick your favorite date",
    note: "Meta text on a cover",
  },
  {
    background: "cream-100",
    foreground: "coral-400",
    title: "Don’t do this",
    note: "Coral-400 is decorative only",
  },
];

const scale: Array<[className: string, label: string, sample: string]> = [
  ["font-display text-mega", "mega · Fraunces 700 · 56 → 144px", "Hello."],
  ["font-display text-display", "display · Fraunces 600 · 44 → 80px", "Less planning."],
  ["font-display text-h1", "h1 · Fraunces 600 · 34 → 52px", "Sam’s 27th birthday"],
  ["font-display text-h2", "h2 · Fraunces 500 · 26 → 34px", "Which date works?"],
  ["text-h3", "h3 · DM Sans 600 · 20 → 22px", "Saturday brunch at Lula’s"],
  [
    "text-body",
    "body · DM Sans 400 · 16px",
    "Pick the dates that work for you. You can change your answer any time before the plan is confirmed.",
  ],
  ["text-small", "small · DM Sans 400 · 14px", "Sat, Nov 14 · 11:00 AM PST"],
  ["text-eyebrow uppercase", "eyebrow · DM Sans 600 · 12px", "In planning"],
];

export function ColorsTypePanel() {
  return (
    <Panel>
      <section aria-labelledby="colors-title" className="flex flex-col gap-12">
        <SectionHeading number="01" id="colors-title" title="Color">
          Warm cream paper, deep ink, one confident coral, and four pastel cover colors that make
          every Gather feel like its own little poster.
        </SectionHeading>

        {palette.map((group) => (
          <div key={group.name} className="flex flex-col gap-5">
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <h3 className="font-display text-h2">{group.name}</h3>
              <p className="text-small text-ink-600">{group.note}</p>
            </div>
            <div className={`grid gap-4 ${group.grid}`}>
              {group.swatches.map((swatch) => (
                <ColorSwatch key={swatch.token} {...swatch} />
              ))}
            </div>
          </div>
        ))}

        <div className="flex flex-col gap-5">
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <h3 className="font-display text-h2">Real combinations</h3>
            <p className="text-small text-ink-600">
              Contrast ratios are calculated live from the tokens.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {pairings.map((pairing) => (
              <ColorPairing key={pairing.title} {...pairing} />
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="type-title" className="flex flex-col gap-12">
        <SectionHeading number="02" id="type-title" title="Typography">
          Fraunces brings the editorial drama; DM Sans keeps the interface calm and readable.
          Headlines scale smoothly from phone to desktop.
        </SectionHeading>

        <div className="grid gap-5 md:grid-cols-[1.3fr_1fr]">
          <Card tone="lavender" className="flex flex-col justify-between gap-8 overflow-hidden">
            <div className="flex items-start justify-between gap-4">
              <p className="text-eyebrow uppercase">Display · Fraunces</p>
              <Sticker tone="cream" tilt={6} size="sm">
                Soft + wonky
              </Sticker>
            </div>
            <p
              aria-hidden="true"
              className="font-display text-[clamp(7rem,4rem+14vw,13rem)] leading-[0.8] font-semibold"
            >
              Aa<span className="text-coral-600 italic">g</span>
            </p>
            <p className="font-display text-h3 font-normal break-words">
              ABCDEFGHIJKLM <span className="italic">nopqrstuvwxyz</span> 0123456789
            </p>
          </Card>
          <Card className="flex flex-col justify-between gap-8">
            <p className="text-eyebrow uppercase">Interface · DM Sans</p>
            <p
              aria-hidden="true"
              className="text-[clamp(6rem,4rem+8vw,9rem)] leading-[0.85] font-semibold tracking-tight"
            >
              Aa
            </p>
            <p className="text-ink-600">
              Regular for reading, semibold for labels and buttons. Never smaller than 16px for body
              text on phones.
            </p>
          </Card>
        </div>

        <dl className="flex flex-col">
          {scale.map(([className, label, sample]) => (
            <div
              key={label}
              className="grid gap-2 border-t border-line py-6 md:grid-cols-[14rem_1fr] md:items-baseline md:gap-8"
            >
              <dt className="font-mono text-small text-ink-600">{label}</dt>
              <dd className={`min-w-0 break-words ${className}`}>{sample}</dd>
            </div>
          ))}
        </dl>

        <div className="flex flex-col gap-5">
          <h3 className="font-display text-h2">Hierarchy in practice</h3>
          <div className="grid gap-5 md:grid-cols-2">
            <Card tone="blush" stacked className="flex flex-col gap-3">
              <p className="text-eyebrow uppercase">In planning · 4 friends</p>
              <p className="font-display text-h1">
                Karaoke, <span className="italic">obviously</span>
              </p>
              <p>Pick the nights you can make it. Maya will lock in the date on Thursday.</p>
              <p className="text-small text-ink-600">Created by Maya · 2 days ago</p>
            </Card>
            <ol className="flex flex-col justify-center gap-4 text-small text-ink-600">
              <li>
                <strong className="text-ink-900">1. Eyebrow</strong> sets context in a whisper.
              </li>
              <li>
                <strong className="text-ink-900">2. Serif headline</strong> carries the personality.
              </li>
              <li>
                <strong className="text-ink-900">3. Body</strong> explains what to do next, in plain
                words.
              </li>
              <li>
                <strong className="text-ink-900">4. Meta</strong> stays quiet in ink-600.
              </li>
            </ol>
          </div>
        </div>
      </section>
    </Panel>
  );
}
