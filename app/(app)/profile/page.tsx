import type { Metadata } from "next";
import { ComingSoon } from "@/components/layout/coming-soon";
import { ButtonLink } from "@/components/ui/button-link";

export const metadata: Metadata = { title: "Profile" };

export default function ProfilePage() {
  return (
    <ComingSoon
      eyebrow="Your profile"
      title="Make it yours."
      body="You’ll be able to set the name and avatar color your friends see. Accounts arrive first, then profiles."
      milestone="Milestone 3"
      tone="blush"
      actions={<ButtonLink href="/dashboard">Back to the demo</ButtonLink>}
    />
  );
}
