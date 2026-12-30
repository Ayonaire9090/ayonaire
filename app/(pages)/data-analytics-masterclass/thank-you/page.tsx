import type { Metadata } from "next";
import { generateSEO } from "@/lib/seo";
import { ClassicThankYouPage } from "@/components/masterclass-optin/classic/thank-you/classic-thank-you-page";
import { dataAnalyticsThankYou } from "./content";

export const metadata: Metadata = generateSEO({
  title: "You’re Almost Done | Data Analytics Masterclass",
  description: "Join the WhatsApp community to get your Data Analytics masterclass access link and important updates.",
  canonical: "/data-analytics-masterclass/thank-you",
  noIndex: true,
});

export default function DataAnalyticsMasterclassThankYouPage() {
  return <ClassicThankYouPage content={dataAnalyticsThankYou} />;
}
