import { cn } from "@/lib/utils";
import { h2, hand, highlight, reveal, slabs, wrap } from "./styles";
import { LockIcon, LogoSlabs } from "./icons";
import { CtaButton } from "./cta-button";

export function WhySection() {
  return (
    <section
      id="why"
      className="relative isolate overflow-x-clip pb-[clamp(110px,12vw,150px)] pt-[calc(clamp(150px,21vw,290px)+clamp(56px,6vw,80px))] text-center"
    >
      <LogoSlabs className={cn(slabs, "left-[clamp(-200px,-9vw,-70px)] top-[clamp(60px,8vw,140px)] [transform:scaleX(-1)_rotate(-8deg)] max-[700px]:left-[-130px]")} />
      <div className={wrap}>
        <div data-reveal className={cn(reveal, "mx-auto mb-[clamp(90px,10vw,130px)] grid justify-items-center gap-4")}>
          <CtaButton source="hero-cta">Yes! Reserve My Free Spot</CtaButton>
          <p className="m-0 flex items-center justify-center gap-2 text-center text-[14.5px] font-medium leading-normal text-[var(--mc-muted)]">
            <LockIcon className="size-4 flex-none text-[#3F9B4F]" />
            100% Free. Register to receive your masterclass access link.
          </p>
        </div>

        <p data-reveal className={cn(reveal, hand, "mx-auto mb-[22px]")}>believe it or not…</p>
        <h2 data-reveal className={cn(reveal, h2, "max-w-[900px]")}>
          International Companies <span className={highlight}>Pay AI/ML Engineers Thousands of Dollars per Month</span>{" "}
          to Build Intelligent Systems That Solve Real Business Problems.
        </h2>
        <p data-reveal className={cn(reveal, "mx-auto mt-[clamp(40px,5vw,60px)] max-w-[672px] text-[clamp(18px,1.7vw,21.8px)] font-medium leading-[1.9] [&_strong]:text-[var(--mc-heading)]")}>
          And the ability to <strong className="font-extrabold">take AI systems from research to production</strong> makes you{" "}
          <strong className="font-extrabold">even more valuable</strong> to these businesses.
        </p>
        <p data-reveal className={cn(reveal, "mx-auto mt-7 max-w-[672px] [&_strong]:font-extrabold [&_strong]:text-[var(--mc-heading)]")}>
          Imagine earning <strong>$5,000 per month</strong> working remotely as an AI/ML Engineer. That’s{" "}
          <strong>$60,000 per year</strong> building intelligent applications, developing AI Agents and solving complex
          business problems.
        </p>
      </div>
    </section>
  );
}
