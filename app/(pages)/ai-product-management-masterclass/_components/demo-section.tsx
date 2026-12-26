import { cn } from "@/lib/utils";
import { RichText } from "@/components/masterclass-optin/shared/rich-text";
import { CtaButton, CtaRow } from "@/components/masterclass-optin/spotlight/cta-button";
import { bodyLarge, h2, hand, section, statement, wrap } from "@/components/masterclass-optin/spotlight/styles";
import { CrossIcon, DocumentIcon, EvaluationIcon, MetricsIcon, PrototypeIcon, SearchIcon, TargetIcon } from "./icons";

const problems = [
  "Customers are getting **incorrect answers**.",
  "The company **keeps spending money** on AI usage.",
  "And management **cannot clearly explain** whether the application is improving the business.",
];

const steps = [
  { Icon: SearchIcon, text: "Identify **what’s actually wrong** with the AI application." },
  { Icon: TargetIcon, text: "Understand the customer problem and **define what success should look like**." },
  { Icon: DocumentIcon, text: "Create a simple **AI Product Requirements Document (PRD)**." },
  { Icon: PrototypeIcon, text: "Examine an **AI-powered prototype** and recommend improvements." },
  { Icon: EvaluationIcon, text: "Design basic AI evaluations to test whether the application is producing **useful and reliable answers**." },
  { Icon: MetricsIcon, text: "Identify the metrics that could help the company **measure product performance and business impact**." },
];

const mid = cn(bodyLarge, "mx-auto max-w-[44ch] text-balance leading-[1.8] max-[700px]:max-w-[25ch] [&+&]:mt-5");

/** Live demo: an AI PM takes a failing support bot and turns it into a product that delivers value. */
export function DemoSection() {
  return (
    <section id="demo" className={cn(section, "bg-[var(--sp-rust)] text-white")}>
      <div className={wrap}>
        <div className="text-center">
          <p className={cn(hand, "text-[#FFE3CC]")}>And as a gift to you, I’ll…</p>
          <h2 className={cn(h2, "text-white")}>
            <RichText text="Show You How an AI[m] Product Manager Takes[d][m] a Failing AI Application[m] and Turns It Into[d] a Product[m] That Delivers[m] Business Value." />
          </h2>
        </div>

        <div className="mt-[clamp(52px,6vw,80px)] grid grid-cols-[minmax(0,.8fr)_minmax(0,1fr)] items-center gap-[clamp(36px,6vw,84px)] max-[860px]:grid-cols-1 max-[700px]:text-center">
          <div className={cn(bodyLarge, "leading-[1.8] [&_p]:max-w-[30ch] [&_p+p]:mt-5 max-[700px]:[&_p]:mx-auto max-[700px]:[&_p]:max-w-[23ch]")}>
            <p className={cn(statement, "!max-w-none text-[clamp(32px,3.6vw,48px)] leading-[1.2]")}>Imagine this.</p>
            <p>
              <RichText text="A company has spent money building an **AI-powered customer support agent**." />
            </p>
            <p>The application is live.</p>
            <p>
              <strong className="font-extrabold">But there’s a problem…</strong>
            </p>
          </div>
          <ul className="rounded-md bg-[#FFFDFB] p-[clamp(26px,3.4vw,46px)] text-left text-[var(--sp-ink)] shadow-[0_40px_60px_-36px_#3A1202] [rotate:1.2deg]">
            {problems.map((item) => (
              <li key={item} className="grid grid-cols-[30px_minmax(0,1fr)] gap-[18px] text-lg leading-[1.7] [&+&]:mt-[26px]">
                <CrossIcon className="mt-0.5 w-[30px]" />
                <span className="max-w-[32ch] text-pretty max-[700px]:max-w-[23ch]">
                  <RichText text={item} />
                </span>
              </li>
            ))}
          </ul>
        </div>

        <p className={cn(statement, "mb-[26px] mt-[clamp(64px,7vw,96px)] text-center text-[clamp(31px,4.1vw,54px)] leading-[1.2] max-[700px]:text-[min(6.7vw,40px)] max-[700px]:leading-[1.3]")}>
          <RichText text="So, was the AI[m] investment worth it?" />
        </p>
        <div className="text-center">
          <p className={mid}>
            <RichText text="That’s the kind of question **an AI Product Manager must be able to answer**." />
          </p>
          <p className={mid}>
            <RichText text="During this live demonstration, I’ll show you how to **approach the problem like an AI PM**." />
          </p>
        </div>

        <p className="mt-[clamp(56px,6vw,80px)] font-[family-name:var(--font-melodrama)] text-[clamp(26px,2.6vw,34px)] font-medium leading-[1.3]">You’ll see how to:</p>
        <ol className="mt-[34px] grid grid-cols-3 gap-y-[60px] max-[860px]:ml-[9px] max-[860px]:grid-cols-1 max-[860px]:gap-10 max-[860px]:border-l-[3px] max-[860px]:border-[#FFC9A4]">
          {steps.map(({ Icon, text }) => (
            <li
              key={text}
              className="relative border-t-[3px] border-[#FFC9A4] pr-[30px] pt-[34px] text-lg leading-[1.65] before:absolute before:left-0 before:top-[-11px] before:size-[19px] before:rounded-full before:bg-white before:content-[''] max-[860px]:border-0 max-[860px]:p-0 max-[860px]:pl-[30px] max-[860px]:before:left-[-11px] max-[860px]:before:top-6"
            >
              <Icon className="mb-[18px] block size-[68px] text-[#FFE3CC] max-[860px]:mb-2.5 max-[860px]:size-[58px]" />
              <span className="block max-w-[27ch] text-pretty max-[860px]:max-w-[25ch]">
                <RichText text={text} />
              </span>
            </li>
          ))}
        </ol>

        <p className="mx-auto mb-8 mt-[clamp(64px,7vw,92px)] max-w-[31ch] text-balance text-center font-[family-name:var(--font-melodrama)] text-[clamp(25px,2.7vw,37px)] font-medium leading-[1.4] max-[700px]:max-w-[21ch]">
          You won’t just learn what AI Product Managers do. You’ll see how they think, make decisions and solve real business problems.
        </p>
        <div className="text-center">
          <p className={mid}>And the beautiful thing?</p>
          <p className={mid}>
            <strong className="font-extrabold">You don’t need to be a Software Engineer to follow along.</strong>
          </p>
        </div>
        <CtaRow>
          <CtaButton source="demo-cta" foldColor="var(--sp-rust)" light>
            Yes! I Want to Experience This Live
          </CtaButton>
        </CtaRow>
      </div>
    </section>
  );
}
