import type { Metadata } from "next";
import { generateSEO } from "@/lib/seo";
import { ByeSection, SpotlightThankYouShell } from "@/components/masterclass-optin/spotlight/thank-you/spotlight-thank-you-shell";
import { pmThankYou } from "./content";
import { DateSection } from "./_components/date-section";
import { FreebiesSection } from "./_components/freebies-section";
import { HeroSection } from "./_components/hero-section";

export const metadata: Metadata = generateSEO({
  title: "You’re Almost Done | AI Product Management Masterclass",
  description: "Join the WhatsApp community to get your AI Product Management masterclass access link and important updates.",
  canonical: "/ai-product-management-masterclass/thank-you",
  noIndex: true,
});

export default function AiPmMasterclassThankYouPage() {
  return (
    <SpotlightThankYouShell>
      <HeroSection whatsappUrl={pmThankYou.whatsappUrl} />
      <main>
        <FreebiesSection gifts={pmThankYou.gifts} whatsappUrl={pmThankYou.whatsappUrl} />
        <DateSection event={pmThankYou.event} discover={pmThankYou.discover} whatsappUrl={pmThankYou.whatsappUrl} />
        <ByeSection seeClassName="mb-[26px] mt-[18px]" teamClassName="text-[clamp(26px,2.6vw,34px)]" />
      </main>
    </SpotlightThankYouShell>
  );
}
