import type { Metadata } from "next";
import { Tape } from "@/components/shapes/shapes";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { ButtonLink } from "@/components/ui/button-link";
import { Card } from "@/components/ui/card";
import { Sticker } from "@/components/ui/sticker";
import { signOut } from "@/lib/actions/auth";
import { requireUser } from "@/lib/dal/auth";

export const metadata: Metadata = { title: "Profile" };

export default async function ProfilePage() {
  const user = await requireUser("/profile");

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-10 px-5 py-14 md:px-8 md:py-20">
      <div className="flex flex-col items-start gap-4">
        <p className="text-eyebrow text-ink-600 uppercase">Your profile</p>
        <h1 className="font-display text-display [overflow-wrap:anywhere]">
          Hi, <span className="text-coral-600 italic">{user.displayName}.</span>
        </h1>
      </div>

      <div className="relative pt-4">
        <Tape className="top-0 left-10 z-10 -rotate-6" />
        <Card tone="blush" stacked className="flex flex-col gap-6">
          <div className="flex items-start justify-between gap-4">
            <div className="flex min-w-0 items-center gap-4">
              <Avatar name={user.displayName} color={user.color} size="lg" />
              <dl className="flex min-w-0 flex-col gap-1">
                <dt className="sr-only">Name</dt>
                <dd className="font-display text-h2 [overflow-wrap:anywhere]">
                  {user.displayName}
                </dd>
                <dt className="sr-only">Email</dt>
                <dd className="text-ink-600 [overflow-wrap:anywhere]">{user.email}</dd>
              </dl>
            </div>
            {/* The wrapper controls visibility; Sticker's own inline-flex would beat "hidden". */}
            <span className="hidden shrink-0 sm:block">
              <Sticker tone="cream" tilt={3} size="sm">
                Editing in Milestone 3
              </Sticker>
            </span>
          </div>
          <p className="text-ink-600">
            Soon you’ll be able to change the name and avatar color your friends see.
          </p>
        </Card>
      </div>

      <section aria-labelledby="account-title" className="flex flex-col gap-4">
        <h2 id="account-title" className="font-display text-h2">
          Account
        </h2>
        <div className="flex flex-wrap items-center gap-3">
          {/* A Server Action: signs out on the server, so it works even without JavaScript. */}
          <form action={signOut}>
            <Button type="submit" variant="secondary">
              Sign out
            </Button>
          </form>
          <ButtonLink href="/dashboard" variant="ghost">
            Back to your dashboard
          </ButtonLink>
        </div>
      </section>
    </div>
  );
}
