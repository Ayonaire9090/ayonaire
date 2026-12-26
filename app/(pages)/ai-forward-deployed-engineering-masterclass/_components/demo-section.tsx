import { cn } from "@/lib/utils";
import { RichText } from "@/components/masterclass-optin/shared/rich-text";
import { h2, hand, section, wrap } from "@/components/masterclass-optin/spotlight/styles";
import { AgentDataIcon, DiscoveryIcon, ProblemIcon, SolutionIcon } from "./icons";

const steps = [
  { Icon: DiscoveryIcon, text: "Walk through a **client discovery session**" },
  { Icon: ProblemIcon, text: "Identify the **business problem**" },
  { Icon: SolutionIcon, text: "Design an **AI solution**" },
  { Icon: AgentDataIcon, text: "Demonstrate an intelligent agent **connected to business data**" },
];

/** Live demo: an AI FDE takes a real business problem and turns it into a working AI solution. */
export function DemoSection() {
  return (
    <section id="demo" className={cn(section, "bg-[var(--sp-rust)] text-white")}>
      <div className={wrap}>
        <div className="text-center">
          <p className={cn(hand, "text-[#FFE3CC]")}>And as a gift to you, I’ll…</p>
          <h2 className={cn(h2, "text-white")}>
            <RichText text="Show You How an AI[m] Forward Deployed Engineer[d][m] Takes a Real Business[m] Problem and Turns It Into[d][m] a Working AI Solution." />
          </h2>
        </div>

        <p className="mt-[clamp(48px,5vw,68px)] font-[family-name:var(--font-melodrama)] text-[clamp(24px,2.4vw,32px)] font-medium leading-[1.3]">We’ll…</p>
        <ol className="mt-[26px] grid grid-cols-4 max-[860px]:ml-[9px] max-[860px]:grid-cols-1 max-[860px]:gap-[38px] max-[860px]:border-l-[3px] max-[860px]:border-[#FFC9A4]">
          {steps.map(({ Icon, text }) => (
            <li
              key={text}
              className="relative border-t-[3px] border-[#FFC9A4] pr-6 pt-[34px] text-lg leading-[1.6] before:absolute before:left-0 before:top-[-11px] before:size-[19px] before:rounded-full before:bg-white before:content-[''] max-[860px]:border-0 max-[860px]:p-0 max-[860px]:pl-[30px] max-[860px]:before:left-[-11px] max-[860px]:before:top-[26px]"
            >
              <Icon className="mb-[18px] block size-[72px] text-[#FFE3CC] max-[860px]:mb-2.5 max-[860px]:size-[60px]" />
              <span className="block max-w-[19ch] max-[860px]:max-w-[25ch]">
                <RichText text={text} />
              </span>
            </li>
          ))}
        </ol>

        <p className="mx-auto mt-[clamp(52px,6vw,76px)] max-w-[42ch] text-center text-[clamp(19px,1.8vw,23px)] leading-[1.7] max-[700px]:max-w-[25ch]">
          <RichText text="You won’t just hear about the job. **You’ll see what an AI Forward Deployed Engineer actually does.**" />
        </p>
      </div>
    </section>
  );
}
