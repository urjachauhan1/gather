import { AvailabilityPoll } from "@/components/gather/availability-poll";
import { ButtonLab, CardStudio, InputLab } from "./playground";
import { Panel, SectionHeading } from "./section-heading";

export function PlaygroundPanel() {
  return (
    <Panel>
      <section aria-labelledby="studio-title" className="flex flex-col gap-10">
        <SectionHeading id="studio-title" number="01" title="Card studio">
          Switch a Gather between its three stages and try every cover color.
        </SectionHeading>
        <CardStudio />
      </section>

      <section aria-labelledby="availability-title" className="flex flex-col gap-10">
        <SectionHeading id="availability-title" number="02" title="When are you free?">
          Answer for each proposed date. Six friends already have — watch the “Best fit” move as you
          respond.
        </SectionHeading>
        <AvailabilityPoll />
      </section>

      <section aria-labelledby="button-lab-title" className="flex flex-col gap-10">
        <SectionHeading id="button-lab-title" number="03" title="Button lab">
          Mix variants, sizes, and states. The button still works — go on, click it.
        </SectionHeading>
        <ButtonLab />
      </section>

      <section aria-labelledby="input-lab-title" className="flex flex-col gap-10">
        <SectionHeading id="input-lab-title" number="04" title="Input lab">
          Type a name to see live validation, the character counter, and the success state.
        </SectionHeading>
        <InputLab />
      </section>
    </Panel>
  );
}
