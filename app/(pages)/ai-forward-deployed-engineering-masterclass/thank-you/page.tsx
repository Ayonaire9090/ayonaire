import type { Metadata } from "next";
import { generateSEO } from "@/lib/seo";
import { ByeSection, SpotlightThankYouShell } from "@/components/masterclass-optin/spotlight/thank-you/spotlight-thank-you-shell";
import { fdeThankYou } from "./content";
import { DateSection } from "./_components/date-section";
import { FreebiesSection } from "./_components/freebies-section";
import { HeroSection } from "./_components/hero-section";

export const metadata: Metadata = generateSEO({
  title: "You’re Almost Done | AI Forward Deployed Engineering Masterclass",
  description: "Join the WhatsApp community to get your AI Forward Deployed Engineering masterclass access link and important updates.",
  canonical: "/ai-forward-deployed-engineering-masterclass/thank-you",
  noIndex: true,
});

export default function AiFdeMasterclassThankYouPage() {
  return (
    <SpotlightThankYouShell>
      <HeroSection whatsappUrl={fdeThankYou.whatsappUrl} />
      <main>
        <FreebiesSection gifts={fdeThankYou.gifts} whatsappUrl={fdeThankYou.whatsappUrl} />
        <DateSection event={fdeThankYou.event} whatsappUrl={fdeThankYou.whatsappUrl} />
        <ByeSection seeClassName="mb-[22px] mt-3.5" teamClassName="text-[clamp(25px,2.4vw,32px)]" />
      </main>
    </SpotlightThankYouShell>
  );
}
