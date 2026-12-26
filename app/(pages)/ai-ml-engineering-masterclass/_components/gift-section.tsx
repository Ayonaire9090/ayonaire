import { cn } from "@/lib/utils";
import { h2, highlight, reveal, slabs, wrap } from "./styles";
import { GiftIcon, LogoSlabs } from "./icons";
import { CtaButton, CtaRow } from "./cta-button";
import { MasterclassThumbnail } from "./masterclass-thumbnail";

export function GiftSection() {
  return (
    <section id="gift" className="relative isolate overflow-x-clip pb-[clamp(110px,12vw,150px)] text-center">
      <LogoSlabs className={cn(slabs, "left-[clamp(-200px,-9vw,-70px)] top-[clamp(60px,8vw,140px)] [transform:scaleX(-1)_rotate(-8deg)] max-[700px]:left-[-130px]")} />
      <div className={wrap}>
        <GiftIcon
          data-reveal
          className={cn(reveal, "mx-auto mb-[clamp(44px,5vw,60px)] mt-[clamp(30px,4vw,48px)] block h-auto w-[clamp(160px,13vw,200px)] text-[var(--mc-orange)] [&_*]:[stroke-width:2.2]")}
        />
        <h2 data-reveal className={cn(reveal, h2)}>
          And as a <span className={highlight}>Gift to You</span>, I’ll…
        </h2>
        <p data-reveal className={cn(reveal, "mx-auto mt-[30px] max-w-[704px] text-[clamp(19px,2vw,25.9px)] font-medium leading-normal")}>
          Show you how to{" "}
          <span className="font-bold underline decoration-[1.5px] underline-offset-[5px]">
            take an industry-grade AI Engineering project from research to production
          </span>{" "}
          and build the kind of projects <strong className="font-extrabold">high-paying companies want to see in your portfolio</strong>.
        </p>
        <p data-reveal className={cn(reveal, "mx-auto mt-[18px] max-w-[640px] text-[17px] italic leading-[1.7] text-[var(--mc-muted)]")}>
          You won’t just learn what to build. You’ll see how professional AI Engineers{" "}
          <strong className="font-extrabold">solve real business problems from start to finish</strong>.
        </p>
        <div data-reveal className={reveal}>
          <MasterclassThumbnail source="thumbnail-gift" className="mt-[clamp(44px,5vw,60px)]" />
        </div>
        <CtaRow>
          <CtaButton source="gift-cta">Reserve My Free Seat</CtaButton>
        </CtaRow>
      </div>
    </section>
  );
}
