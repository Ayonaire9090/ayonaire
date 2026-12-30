import { cn } from "@/lib/utils";
import { LockIcon, LogoSlabs } from "../shared/icons";
import { RichText } from "../shared/rich-text";
import { CtaButton } from "./cta-button";
import { h2, hand, reveal, slabs, wrap } from "./styles";
import type { ClassicOptinContent } from "./types";

export function WhySection({ why }: { why: ClassicOptinContent["why"] }) {
  return (
    <section
      id="why"
      className={cn(
        "relative isolate overflow-x-clip pb-[clamp(110px,12vw,150px)] text-center",
        why.showRegisterCta
          ? "pt-[calc(clamp(150px,21vw,290px)+clamp(56px,6vw,80px))]"
          : "pt-[calc(clamp(150px,21vw,290px)+clamp(90px,10vw,130px))]",
      )}
    >
      <LogoSlabs className={cn(slabs, "left-[clamp(-200px,-9vw,-70px)] top-[clamp(60px,8vw,140px)] [transform:scaleX(-1)_rotate(-8deg)] max-[700px]:left-[-130px]")} />
      <div className={wrap}>
        {why.showRegisterCta && (
          <div data-reveal className={cn(reveal, "mx-auto mb-[clamp(90px,10vw,130px)] grid justify-items-center gap-4")}>
            <CtaButton source="hero-cta">Yes! Reserve My Free Spot</CtaButton>
            <p className="m-0 flex items-center justify-center gap-2 text-center text-[14.5px] font-medium leading-normal text-[var(--mc-muted)]">
              <LockIcon className="size-4 flex-none text-[#3F9B4F]" />
              100% Free. Register to receive your masterclass access link.
            </p>
          </div>
        )}

        <p data-reveal className={cn(reveal, hand, "mx-auto mb-[22px]")}>believe it or not…</p>
        <h2 data-reveal className={cn(reveal, h2, "max-w-[900px]")}>
          <RichText text={why.headline} />
        </h2>
        <p data-reveal className={cn(reveal, "mx-auto mt-[clamp(40px,5vw,60px)] max-w-[672px] text-[clamp(18px,1.7vw,21.8px)] font-medium leading-[1.9]")}>
          <RichText text={why.lead} strongClassName="text-[var(--mc-heading)]" />
        </p>
        <p data-reveal className={cn(reveal, "mx-auto mt-7 max-w-[672px]")}>
          <RichText text={why.body} strongClassName="text-[var(--mc-heading)]" />
        </p>
      </div>
    </section>
  );
}
