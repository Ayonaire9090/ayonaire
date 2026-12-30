import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { AyonaireLogo } from "../shared/icons";
import { RichText } from "../shared/rich-text";
import { HeroCard } from "./hero-card";
import { CtaButton, CtaRow } from "./cta-button";
import { SlabEdge } from "./icons";
import { edge, hand } from "./styles";
import type { SpotlightOptinContent } from "./types";

type HeroSectionProps = {
  hero: SpotlightOptinContent["hero"];
  /** Illustration on the right of the hero card (page-specific). */
  art: ReactNode;
  /** "cards" = padded card with stacked UI cards; "diagram" = full-bleed diagram on the right. */
  cardLayout: "cards" | "diagram";
  /** Extra classes for the sub-heading, e.g. a narrower max width. */
  subClassName?: string;
};

export function HeroSection({ hero, art, cardLayout, subClassName }: HeroSectionProps) {
  return (
    <header id="top" className="relative bg-[radial-gradient(at_0_0,#C4501B_0,#24170F_44%)] px-6 pt-5 text-center text-white">
      <AyonaireLogo className="mx-auto block h-[clamp(36px,4vw,48px)] w-auto" />
      <p className={cn(hand, "mb-[22px] mt-[clamp(46px,5vw,68px)] text-[#FFA468]")}>Free live &amp; hands-on masterclass…</p>
      <h1 className="whitespace-nowrap font-[family-name:var(--font-melodrama)] text-[clamp(30px,3.9vw,60px)] font-medium leading-[1.22] max-[700px]:text-[min(6.4vw,40px)] max-[700px]:leading-[1.32]">
        <RichText text={hero.headline} />
      </h1>
      <p
        className={cn(
          "mx-auto mt-[26px] max-w-[54ch] text-pretty text-[clamp(17px,1.5vw,20px)] leading-[1.75] text-[#F6E2D4] max-[700px]:max-w-[25ch]",
          subClassName,
        )}
      >
        <RichText text={hero.sub} strongClassName="text-white" />
      </p>
      <CtaRow className="mt-9">
        <CtaButton source="hero-cta" foldColor="#24170F">
          Yes! Reserve My Free Spot
        </CtaButton>
      </CtaRow>

      <HeroCard title={hero.cardTitle} ariaLabel={hero.cardAriaLabel} layout={cardLayout}>
        {art}
      </HeroCard>

      <div className="relative -mx-6 -mt-[60px] h-[clamp(90px,13vw,190px)]">
        <SlabEdge fill="var(--sp-cream)" className={edge} />
      </div>
    </header>
  );
}
