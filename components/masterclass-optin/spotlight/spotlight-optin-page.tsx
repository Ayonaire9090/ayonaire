import type { CSSProperties, ReactNode } from "react";
import { melodrama, rope, salt } from "@/app/fonts";
import { cn } from "@/lib/utils";
import { RegistrationProvider } from "../shared/registration-context";
import { RegistrationDialog } from "../shared/registration-dialog";
import { HeroSection } from "./hero-section";
import { LearnSection } from "./learn-section";
import { AudienceSection } from "./audience-section";
import { RegisterSection } from "./register-section";
import { HostSection } from "./host-section";
import { PageFooter } from "./page-footer";
import type { SpotlightOptinContent } from "./types";

/** Colour tokens for this layout. Sections read them as var(--sp-*). */
const theme = {
  "--sp-cream": "#FFF7F0",
  "--sp-peach": "#FBE3D1",
  "--sp-ink": "#1C1512",
  "--sp-heading": "#331709",
  "--sp-muted": "#6B5548",
  "--sp-orange": "#F46720",
  "--sp-rust": "#B8450F",
} as CSSProperties;

type SpotlightOptinPageProps = {
  content: SpotlightOptinContent;
  /** Illustration inside the hero card. */
  heroArt: ReactNode;
  heroCardLayout: "cards" | "diagram";
  heroSubClassName?: string;
  /** Page-specific "Believe it or not…" section. */
  opportunity: ReactNode;
  /** Page-specific "And as a gift to you…" demo section. */
  demo: ReactNode;
};

/**
 * "Spotlight" masterclass opt-in page: dark hero with an illustrated card, expandable lesson cards,
 * a paper sheet of who it's for, a live demo, an event ticket with an inline form and Meet Me.
 * Used by the AI Product Management and AI Forward Deployed Engineering masterclass pages.
 */
export function SpotlightOptinPage({ content, heroArt, heroCardLayout, heroSubClassName, opportunity, demo }: SpotlightOptinPageProps) {
  return (
    <RegistrationProvider>
      <div
        style={theme}
        className={cn(
          melodrama.variable,
          rope.variable,
          salt.variable,
          "overflow-x-clip bg-[var(--sp-cream)] font-[family-name:var(--font-rope)] text-[17px] leading-[1.85] text-[var(--sp-ink)] antialiased",
        )}
      >
        <HeroSection hero={content.hero} art={heroArt} cardLayout={heroCardLayout} subClassName={heroSubClassName} />
        <main>
          {opportunity}
          <LearnSection learn={content.learn} />
          <AudienceSection audience={content.audience} />
          {demo}
          <RegisterSection register={content.register} event={content.event} formName={content.formName} />
          <HostSection host={content.host} />
        </main>
        <PageFooter />
        <RegistrationDialog formName={content.formName} thumbnail={content.dialogThumbnail} event={content.event} />
      </div>
    </RegistrationProvider>
  );
}
