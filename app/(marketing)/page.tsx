import { ActivityMarquee } from "./_components/activity-marquee";
import { ClosingCta } from "./_components/closing-cta";
import { GroupChatProblem } from "./_components/group-chat-problem";
import { Hero } from "./_components/hero";
import { HowItWorks } from "./_components/how-it-works";
import { ProductPreviews } from "./_components/product-previews";

export default function LandingPage() {
  return (
    <>
      <Hero />
      <ActivityMarquee />
      <GroupChatProblem />
      <HowItWorks />
      <ProductPreviews />
      <ClosingCta />
    </>
  );
}
