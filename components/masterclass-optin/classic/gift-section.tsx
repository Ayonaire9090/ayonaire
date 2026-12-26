import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { GiftIcon, LogoSlabs } from "../shared/icons";
import { RichText } from "../shared/rich-text";
import { CtaButton, CtaRow } from "./cta-button";
import { MasterclassThumbnail } from "./masterclass-thumbnail";
import { h2, reveal, slabs, wrap } from "./styles";
import type { ClassicOptinContent } from "./types";

type GiftSectionProps = { gift: ClassicOptinContent["gift"]; thumbnailSrc?: string; thumbnailArt?: ReactNode };

export function GiftSection({ gift, thumbnailSrc, thumbnailArt }: GiftSectionProps) {
  return (
    <section id="gift" className="relative isolate overflow-x-clip pb-[clamp(110px,12vw,150px)] text-center">
      <LogoSlabs className={cn(slabs, "left-[clamp(-200px,-9vw,-70px)] top-[clamp(60px,8vw,140px)] [transform:scaleX(-1)_rotate(-8deg)] max-[700px]:left-[-130px]")} />
      <div className={wrap}>
        <GiftIcon
          data-reveal
          className={cn(reveal, "mx-auto mb-[clamp(44px,5vw,60px)] mt-[clamp(30px,4vw,48px)] block h-auto w-[clamp(160px,13vw,200px)] text-[var(--mc-orange)] [&_*]:[stroke-width:2.2]")}
        />
        <h2 data-reveal className={cn(reveal, h2)}>
          <RichText text="And as a ==Gift to You==, I’ll…" />
        </h2>
        <p data-reveal className={cn(reveal, "mx-auto mt-[30px] max-w-[704px] text-[clamp(19px,2vw,25.9px)] font-medium leading-normal")}>
          <RichText text={gift.body} />
        </p>
        <p data-reveal className={cn(reveal, "mx-auto mt-[18px] max-w-[640px] text-[17px] italic leading-[1.7] text-[var(--mc-muted)]")}>
          <RichText text={gift.note} />
        </p>
        <div data-reveal className={reveal}>
          <MasterclassThumbnail source="thumbnail-gift" src={thumbnailSrc} art={thumbnailArt} className="mt-[clamp(44px,5vw,60px)]" />
        </div>
        <CtaRow>
          <CtaButton source="gift-cta">{gift.ctaLabel}</CtaButton>
        </CtaRow>
      </div>
    </section>
  );
}
