import type { CSSProperties, ReactNode } from "react";
import { melodrama, rope, salt } from "@/app/fonts";
import { cn } from "@/lib/utils";
import { RegistrationProvider } from "../shared/registration-context";
import { RegistrationDialog } from "../shared/registration-dialog";
import { RevealOnScroll } from "../shared/reveal-on-scroll";
import { HeroSection } from "./hero-section";
import { WhySection } from "./why-section";
import { LearnSection } from "./learn-section";
import { AudienceSection } from "./audience-section";
import { GiftSection } from "./gift-section";
import { DetailsSection } from "./details-section";
import { HostSection } from "./host-section";
import { PageFooter } from "./page-footer";
import type { ClassicOptinContent } from "./types";

/** Colour tokens for this layout. Sections read them as var(--mc-*). */
const theme = {
  "--mc-cream": "#FCF1E8",
  "--mc-cream-deep": "#F7DECB",
  "--mc-heading": "#3A1C10",
  "--mc-ink": "#1C1512",
  "--mc-muted": "#8A6E5C",
  "--mc-orange": "#F46720",
  "--mc-orange-dark": "#C24E14",
  "--mc-border": "#EBC3A5",
} as CSSProperties;

/**
 * "Classic" masterclass opt-in page: dark hero with a tilted thumbnail, numbered lesson cards,
 * tilted audience cards, gift, event details and Meet Me. Every CTA opens the registration pop-up.
 * Used by the AI/ML Engineering and Data Analytics masterclass pages.
 */
type ClassicOptinPageProps = {
  content: ClassicOptinContent;
  /** Thumbnail artwork drawn in code, shown when content.hero.thumbnailSrc is not set. */
  thumbnailArt?: ReactNode;
};

export function ClassicOptinPage({ content, thumbnailArt }: ClassicOptinPageProps) {
  return (
    <RegistrationProvider>
      <div
        style={theme}
        className={cn(
          melodrama.variable,
          rope.variable,
          salt.variable,
          "overflow-x-clip bg-[var(--mc-cream)] font-[family-name:var(--font-rope)] text-[17px] leading-[1.9] text-[var(--mc-ink)] antialiased",
        )}
      >
        <HeroSection hero={content.hero} thumbnailArt={thumbnailArt} />
        <main>
          <WhySection why={content.why} />
          <LearnSection learn={content.learn} />
          <AudienceSection audience={content.audience} />
          <GiftSection gift={content.gift} thumbnailSrc={content.hero.thumbnailSrc} thumbnailArt={thumbnailArt} />
          <DetailsSection details={content.details} event={content.event} />
          <HostSection host={content.host} />
        </main>
        <PageFooter />
        <RegistrationDialog formName={content.formName} thumbnail={content.dialogThumbnail} event={content.event} />
      </div>
      <RevealOnScroll />
    </RegistrationProvider>
  );
}
