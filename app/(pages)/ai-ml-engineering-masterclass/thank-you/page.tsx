import type { Metadata } from "next";
import { generateSEO } from "@/lib/seo";
import { ClassicThankYouPage } from "@/components/masterclass-optin/classic/thank-you/classic-thank-you-page";
import { aiMlThankYou } from "./content";

export const metadata: Metadata = generateSEO({
  title: "You’re Almost Done | AI/ML Engineering Masterclass",
  description: "Join the WhatsApp community to get your AI/ML Engineering masterclass access link and important updates.",
  canonical: "/ai-ml-engineering-masterclass/thank-you",
  noIndex: true,
});

export default function AiMlMasterclassThankYouPage() {
  return <ClassicThankYouPage content={aiMlThankYou} />;
}
