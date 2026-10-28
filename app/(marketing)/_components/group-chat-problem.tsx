import { Squiggle } from "@/components/shapes/shapes";
import { Avatar } from "@/components/ui/avatar";
import { Sticker } from "@/components/ui/sticker";
import { people } from "@/lib/mock/gatherings";
import { cn } from "@/lib/utils/cn";

const thread = [
  { who: people.ava, text: "we should do something this month!!" },
  { who: people.jordan, text: "YES" },
  { who: people.sam, text: "omg yes 🙌" },
  { who: people.leo, text: "when tho" },
  { who: people.priya, text: "I’m free the 14th? or 21st? maybe" },
  { who: people.noah, text: "wait what are we doing" },
];

/** "Sound familiar?" — the problem Gather solves, told as a group chat that fizzles. */
export function GroupChatProblem() {
  return (
    <section
      aria-labelledby="problem-title"
      className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-2"
    >
      <div className="flex flex-col gap-6">
        <p className="text-eyebrow text-coral-600 uppercase">The problem</p>
        <h2 id="problem-title" className="font-display text-display">
          Most plans die in the <span className="italic">group chat.</span>
        </h2>
        <Squiggle />
        <p className="max-w-[46ch] text-ink-600">
          Everyone’s in. Nobody picks a date. Five people suggest five weekends, the idea gets
          buried under memes, and one friend ends up chasing everyone one by one. Gather gives the
          plan a home, so it actually happens.
        </p>
      </div>

      <figure className="relative">
        <div className="flex flex-col gap-3 rounded-sheet bg-cream-200 p-5 md:p-8">
          <figcaption className="sr-only">
            A group chat where everyone agrees to hang out but no plan is ever made.
          </figcaption>
          {thread.map((message, index) => (
            <div
              key={message.text}
              className={cn("flex items-end gap-2.5", index % 2 === 1 && "flex-row-reverse")}
            >
              <Avatar name={message.who.name} color={message.who.color} size="sm" />
              <p
                className={cn(
                  "max-w-[75%] rounded-[1.25rem] px-4 py-2.5 shadow-paper",
                  index % 2 === 1
                    ? "rounded-br-md bg-ink-900 text-cream-50"
                    : "rounded-bl-md bg-cream-50",
                )}
              >
                {message.text}
              </p>
            </div>
          ))}
          <p className="mt-2 text-center text-small text-ink-600">Seen by 7 · 3 weeks ago</p>
        </div>
        <Sticker
          aria-hidden="true"
          tone="coral"
          size="lg"
          tilt={6}
          className="absolute -top-5 right-4 md:-right-6"
        >
          Sound familiar?
        </Sticker>
      </figure>
    </section>
  );
}
