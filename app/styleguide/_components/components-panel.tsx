import type { ReactNode } from "react";
import { Avatar, AvatarStack } from "@/components/ui/avatar";
import { Button, type ButtonVariant } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { DateBadge } from "@/components/ui/date-badge";
import { Input } from "@/components/ui/input";
import { Sticker } from "@/components/ui/sticker";
import { Textarea } from "@/components/ui/textarea";
import { EventCard } from "./event-card";
import { InvitationCard } from "./invitation-card";
import { friends } from "./mock-data";
import { Panel, SectionHeading } from "./section-heading";

const buttonRows: Array<{ variant: ButtonVariant; label: string; use: string }> = [
  { variant: "primary", label: "Start a Gather", use: "The one main action per screen." },
  { variant: "secondary", label: "Vote now", use: "Strong, neutral actions on colored cards." },
  { variant: "soft", label: "See the plan", use: "Quiet actions that still feel tappable." },
  { variant: "ghost", label: "Maybe later", use: "Low-emphasis; underline draws in on hover." },
  { variant: "destructive", label: "Cancel Gather", use: "Always confirmed in a dialog first." },
];

// Static preview of the keyboard focus ring (the real one appears on Tab).
const focusPreview = "outline-2 outline-offset-2 outline-coral-600 outline-solid";

export function ComponentsPanel() {
  return (
    <Panel>
      <section aria-labelledby="buttons-title" className="flex flex-col gap-10">
        <SectionHeading id="buttons-title" number="01" title="Buttons">
          Pills that lift when you hover and squish when you press. Hover and press the live column;
          press Tab to see the real focus ring.
        </SectionHeading>

        <div className="overflow-hidden rounded-sheet bg-cream-50 shadow-paper">
          <div className="hidden grid-cols-[1.2fr_repeat(4,1fr)] gap-4 border-b border-line px-6 py-4 text-eyebrow text-ink-600 uppercase lg:grid">
            <span>Variant</span>
            <span>Live (hover · press)</span>
            <span>Focus</span>
            <span>Loading</span>
            <span>Disabled</span>
          </div>
          <ul>
            {buttonRows.map(({ variant, label, use }) => (
              <li
                key={variant}
                className="grid gap-4 border-b border-line px-5 py-6 last:border-b-0 sm:grid-cols-2 md:px-6 lg:grid-cols-[1.2fr_repeat(4,1fr)] lg:items-center"
              >
                <div className="flex flex-col gap-0.5 sm:col-span-2 lg:col-span-1">
                  <span className="font-display text-h3 font-semibold capitalize">{variant}</span>
                  <span className="text-small text-ink-600">{use}</span>
                </div>
                <State label="Live">
                  <Button variant={variant}>{label}</Button>
                </State>
                <State label="Focus">
                  <Button variant={variant} tabIndex={-1} className={focusPreview}>
                    {label}
                  </Button>
                </State>
                <State label="Loading">
                  <Button variant={variant} loading>
                    Saving…
                  </Button>
                </State>
                <State label="Disabled">
                  <Button variant={variant} disabled>
                    {label}
                  </Button>
                </State>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="cards-title" className="flex flex-col gap-10">
        <SectionHeading id="cards-title" number="02" title="Gather cards">
          Every Gather is a little poster in its cover color. Cards lift and tilt slightly on hover.
        </SectionHeading>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <EventCard
            status="upcoming"
            tone="lavender"
            title="Friday dinner club"
            date="2026-11-13"
            detail="7 friends · 7:30 PM"
            people={7}
          />
          <EventCard
            status="planning"
            tone="butter"
            title="Weekend getaway"
            date="2026-11-21"
            detail="Pick your favorite date"
            people={4}
            className="lg:mt-10"
          />
          <EventCard
            status="confirmed"
            tone="sage"
            title="Sunday hike"
            date="2026-11-15"
            detail="Mt. Tam · 9:00 AM"
            people={3}
          />
        </div>
      </section>

      <section aria-labelledby="friends-title" className="flex flex-col gap-10">
        <SectionHeading id="friends-title" number="03" title="Friends, dates & stickers">
          Small, expressive pieces that make plans feel social. Hover a sticker to give it a wiggle.
        </SectionHeading>
        <div className="grid gap-5 md:grid-cols-3">
          <Card className="flex flex-col gap-6">
            <p className="text-eyebrow text-ink-600 uppercase">Avatars</p>
            <div className="flex items-end gap-3">
              <Avatar name="Maya Lin" color="blush" size="lg" />
              <Avatar name="Jordan Park" color="sage" />
              <Avatar name="Sam Ortiz" color="butter" size="sm" />
            </div>
            <AvatarStack people={friends} label="Seven friends" />
            <AvatarStack people={friends.slice(0, 3)} size="sm" label="Three friends" />
          </Card>
          <Card tone="coral" className="flex flex-col gap-6">
            <p className="text-eyebrow uppercase">Date stamps</p>
            <div className="flex flex-wrap gap-3">
              <DateBadge date="2026-11-13" />
              <DateBadge date="2026-11-14" className="rotate-6" />
              <DateBadge date="2026-12-31" className="-rotate-3" />
            </div>
          </Card>
          <Card tone="sage" className="flex flex-col gap-6">
            <p className="text-eyebrow uppercase">Stickers</p>
            <div className="flex flex-wrap items-center gap-3">
              <Sticker>Best fit</Sticker>
              <Sticker tone="coral" tilt={3}>
                It’s on!
              </Sticker>
              <Sticker tone="lavender" tilt={-6}>
                Group favorite
              </Sticker>
              <Sticker tone="ink" tilt={6}>
                New
              </Sticker>
              <Sticker tone="cream" tilt={0} size="sm">
                3 dates
              </Sticker>
            </div>
          </Card>
        </div>
      </section>

      <section aria-labelledby="forms-title" className="flex flex-col gap-10">
        <SectionHeading id="forms-title" number="04" title="Form fields">
          Labels are always visible. Messages pair an icon with words, so color is never the only
          signal.
        </SectionHeading>
        <form
          aria-label="Form field examples"
          className="grid gap-6 rounded-sheet bg-cream-50 p-5 shadow-paper md:grid-cols-2 md:p-10"
        >
          <Input id="sg-title" label="Title" placeholder="Sam’s 27th 🎂" />
          <Input
            id="sg-location"
            label="Location"
            hint="Optional. A neighborhood is fine."
            defaultValue="Lula’s Café"
          />
          <Input
            id="sg-error"
            label="Title"
            error="Give your Gather a name so friends know what it is."
          />
          <Input
            id="sg-success"
            label="Invite code"
            defaultValue="SAMS-27"
            success="Found it! You’re joining Sam’s 27th."
          />
          <Input id="sg-disabled" label="Host" defaultValue="Maya Lin" disabled />
          <Textarea
            id="sg-description"
            label="Description"
            placeholder="What’s the vibe?"
            hint="Up to 500 characters."
            rows={3}
          />
        </form>
      </section>

      <section aria-labelledby="invite-section-title" className="flex flex-col gap-10">
        <SectionHeading id="invite-section-title" number="05" title="Event invitation">
          What a friend sees when they open a share link: a scrapbook ticket, taped to the page.
        </SectionHeading>
        <div className="rounded-sheet bg-blush-200 px-4 py-12 md:py-16">
          <InvitationCard />
        </div>
      </section>
    </Panel>
  );
}

function State({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col items-start gap-2">
      <span className="text-eyebrow text-ink-600 uppercase lg:sr-only">{label}</span>
      {children}
    </div>
  );
}
