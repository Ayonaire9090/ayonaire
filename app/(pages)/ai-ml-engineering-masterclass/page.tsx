import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { melodrama, rope, salt } from "@/app/fonts";
import { generateSEO } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { RegistrationProvider } from "./_components/registration-context";
import { RegistrationDialog } from "./_components/registration-dialog";
import { RevealOnScroll } from "./_components/reveal-on-scroll";
import { HeroSection } from "./_components/hero-section";
import { WhySection } from "./_components/why-section";
import { LearnSection } from "./_components/learn-section";
import { AudienceSection } from "./_components/audience-section";
import { GiftSection } from "./_components/gift-section";
import { DetailsSection } from "./_components/details-section";
import { HostSection } from "./_components/host-section";
import { PageFooter } from "./_components/page-footer";

export const metadata: Metadata = generateSEO({
  title: "Free AI/ML Engineering Masterclass",
  description:
    "Join a free, live and hands-on masterclass on how to become the kind of AI/ML Engineer companies actually want to hire in 2027: the roles, the roadmap, the projects and how to get hired.",
  keywords: "AI engineering masterclass, machine learning engineer, AI/ML career, free AI training, Ayonaire",
  canonical: "/ai-ml-engineering-masterclass",
});

/** Colour tokens for this page. Sections read them as var(--mc-*). */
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

export default function AiMlEngineeringMasterclassPage() {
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
        <HeroSection />
        <main>
          <WhySection />
          <LearnSection />
          <AudienceSection />
          <GiftSection />
          <DetailsSection />
          <HostSection />
        </main>
        <PageFooter />
        <RegistrationDialog />
      </div>
      <RevealOnScroll />
    </RegistrationProvider>
  );
}
