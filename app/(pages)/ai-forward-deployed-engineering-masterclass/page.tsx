import type { Metadata } from "next";
import { generateSEO } from "@/lib/seo";
import { SpotlightOptinPage } from "@/components/masterclass-optin/spotlight/spotlight-optin-page";
import { aiFdeMasterclass } from "./content";
import { AgentSystemArt } from "./_components/icons";
import { OpportunitySection } from "./_components/opportunity-section";
import { DemoSection } from "./_components/demo-section";

export const metadata: Metadata = generateSEO({
  title: "Free AI Forward Deployed Engineering Masterclass",
  description:
    "Join a free, live and hands-on masterclass: how to break into AI Forward Deployed Engineering and position yourself for international roles, even if you're new to tech.",
  keywords: "AI forward deployed engineer, AIFDE, AI engineering masterclass, free AI training, Ayonaire",
  canonical: "/ai-forward-deployed-engineering-masterclass",
});

export default function AiForwardDeployedEngineeringMasterclassPage() {
  return (
    <SpotlightOptinPage
      content={aiFdeMasterclass}
      heroArt={<AgentSystemArt className="block h-auto w-full py-3.5" />}
      heroCardLayout="diagram"
      heroSubClassName="max-w-[43ch]"
      opportunity={<OpportunitySection />}
      demo={<DemoSection />}
    />
  );
}
