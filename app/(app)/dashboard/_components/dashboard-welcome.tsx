import { PlusBurst, Squiggle, Tape } from "@/components/shapes/shapes";
import { ButtonLink } from "@/components/ui/button-link";
import { DateBadge } from "@/components/ui/date-badge";
import { PlusIcon } from "@/components/ui/icons";
import type { DemoGathering } from "@/lib/mock/gatherings";
import type { Person } from "@/types/gathering";

type DashboardWelcomeProps = {
  user: Person;
  invitedCount: number;
  planningCount: number;
  upcoming: DemoGathering[];
};

/** Greeting, a one-line summary of what needs attention, the create button, and what's next. */
export function DashboardWelcome({
  user,
  invitedCount,
  planningCount,
  upcoming,
}: DashboardWelcomeProps) {
  const firstName = user.name.split(" ")[0];
  const next = upcoming[0];

  const headline =
    invitedCount > 0 ? (
      <>
        Hey {firstName},{" "}
        <span className="text-coral-600 italic">
          {invitedCount} {invitedCount === 1 ? "plan needs" : "plans need"}
        </span>{" "}
        you.
      </>
    ) : (
      <>
        Hey {firstName}, <span className="text-coral-600 italic">you’re all caught up.</span>
      </>
    );

  return (
    <section
      aria-labelledby="welcome-title"
      className="grid items-end gap-10 md:grid-cols-[1.3fr_1fr]"
    >
      <div className="flex flex-col items-start gap-5">
        <p className="text-eyebrow text-ink-600 uppercase">Your plans</p>
        <h1 id="welcome-title" className="font-display text-display">
          {headline}
        </h1>
        <Squiggle />
        <p className="text-ink-600">
          {upcoming.length} coming up · {planningCount} still being decided
        </p>
        <ButtonLink href="/gatherings/new" size="lg">
          <PlusIcon className="size-5" />
          Create a Gather
        </ButtonLink>
      </div>

      {next ? (
        <aside aria-label="Next up" className="relative pt-4">
          <Tape className="top-0 right-10 z-10 rotate-6" />
          <div className="flex -rotate-2 items-center gap-4 rounded-card bg-cream-50 p-5 shadow-stack">
            <DateBadge date={next.date!} />
            <div className="min-w-0">
              <p className="text-eyebrow text-coral-600 uppercase">Next up</p>
              <p className="font-display text-h2">{next.title}</p>
              <p className="text-small text-ink-600">
                {next.time} · {next.location}
              </p>
            </div>
          </div>
        </aside>
      ) : (
        <PlusBurst className="hidden size-36 animate-float justify-self-center md:block" />
      )}
    </section>
  );
}
