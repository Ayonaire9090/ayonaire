import type { Metadata } from "next";
import { generateSEO } from "@/lib/seo";
import { SpotlightOptinPage } from "@/components/masterclass-optin/spotlight/spotlight-optin-page";
import { aiPmMasterclass } from "./content";
import { HeroArt } from "./_components/hero-art";
import { OpportunitySection } from "./_components/opportunity-section";
import { DemoSection } from "./_components/demo-section";

export const metadata: Metadata = generateSEO({
  title: "Free AI Product Management Masterclass",
  description:
    "Join a free, live and hands-on masterclass: how to break into AI Product Management, manage AI-powered applications and turn AI investments into measurable business results.",
  keywords: "AI product management masterclass, AI product manager, AI PM career, free AI training, Ayonaire",
  canonical: "/ai-product-management-masterclass",
});

export default function AiProductManagementMasterclassPage() {
  return (
    <SpotlightOptinPage
      content={aiPmMasterclass}
      heroArt={<HeroArt />}
      heroCardLayout="cards"
      opportunity={<OpportunitySection />}
      demo={<DemoSection />}
    />
  );
}
