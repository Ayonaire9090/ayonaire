import type { Metadata } from "next";
import { generateSEO } from "@/lib/seo";
import { ClassicOptinPage } from "@/components/masterclass-optin/classic/classic-optin-page";
import { dataAnalyticsMasterclass } from "./content";

export const metadata: Metadata = generateSEO({
  title: "Free Data Analytics Masterclass",
  description:
    "Join a free, live and hands-on masterclass: learn how to solve real business problems with Data Analytics and build your own AI Analyst Agents, even if you're new to tech.",
  keywords: "data analytics masterclass, AI analyst agents, data analyst career, free data analytics training, Ayonaire",
  canonical: "/data-analytics-masterclass",
});

export default function DataAnalyticsMasterclassPage() {
  return <ClassicOptinPage content={dataAnalyticsMasterclass} />;
}
