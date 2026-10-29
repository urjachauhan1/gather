import { PlusBurst, Squiggle, Tape } from "@/components/shapes/shapes";
import { ButtonLink } from "@/components/ui/button-link";
import { DateBadge } from "@/components/ui/date-badge";
import { PlusIcon } from "@/components/ui/icons";
import type { GatheringSummary, Person } from "@/types/gathering";

type DashboardWelcomeProps = {
  user: Person;
  /** Nothing planned at all yet: greet them instead of summarizing. */
  isNew: boolean;
  createHref: string;
  invitedCount: number;
  planningCount: number;
  upcoming: GatheringSummary[];
};

/** Greeting, a one-line summary of what needs attention, the create button, and what's next. */
export function DashboardWelcome({
  user,
  isNew,
  createHref,
  invitedCount,
  planningCount,
  upcoming,
}: DashboardWelcomeProps) {
  const firstName = user.name.split(" ")[0];
  const next = upcoming[0];

  const headline = isNew ? (
    <>
      Welcome, {firstName}. <span className="text-coral-600 italic">Let’s plan something.</span>
    </>
  ) : invitedCount > 0 ? (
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
        <h1 id="welcome-title" className="font-display text-display [overflow-wrap:anywhere]">
          {headline}
        </h1>
        <Squiggle />
        <p className="text-ink-600">
          {isNew
            ? "Your plans, invitations, and memories will all live here."
            : `${upcoming.length} coming up · ${planningCount} still being decided`}
        </p>
        <ButtonLink href={createHref} size="lg">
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
