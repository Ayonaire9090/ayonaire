import type { Metadata } from "next";
import { generateSEO } from "@/lib/seo";
import { DesignPage } from "./design-page";

/** Fellowship sales pages converted from the approved designs. Sections: content/sales/<key>/. */
const SALES_PAGES = {
  "ai-engineering-3": {
    title: "AI Engineering 3.0 Fellowship | Ayonaire Academy",
    description: "AI Engineering 3.0: Ayonaire's live, job-focused AI engineering fellowship with real projects and job placement support.",
  },
  "ai-product-management-fellowship": {
    title: "AI-First Product Management Fellowship | Ayonaire Academy",
    description: "Become an AI Product Manager: a live, hands-on fellowship with real AI product work and job placement support.",
  },
  "ai-fde-fellowship": {
    title: "AI Forward Deployed Engineering Fellowship | Ayonaire Academy",
    description: "Become an AI Forward Deployed Engineer: a live fellowship covering enterprise AI delivery, real client-style projects and job placement support.",
  },
  "data-analytics-fellowship": {
    title: "AI-Powered Data Analytics & Agentic BI Fellowship | Ayonaire Academy",
    description: "Go from zero to hire-worthy in AI-powered Data Analytics and Agentic BI, with live classes, real projects and job placement support.",
  },
  "ai-engineering-3-old": {
    title: "AI Engineering 3.0 Fellowship (old design) | Ayonaire Academy",
    description: "Previous design of the AI Engineering 3.0 sales page, kept for comparison.",
  },
  "ai-product-management-fellowship-old": {
    title: "AI Product Management Fellowship (old design) | Ayonaire Academy",
    description: "Previous design of the AI Product Management sales page, kept for comparison.",
  },
  "ai-fde-fellowship-old": {
    title: "AI FDE Fellowship (old design) | Ayonaire Academy",
    description: "Previous design of the AI FDE sales page, kept for comparison.",
  },
  "data-analytics-fellowship-old": {
    title: "Data Analytics Fellowship (old design) | Ayonaire Academy",
    description: "Previous design of the Data Analytics sales page, kept for comparison.",
  },
  "ai-engineering-3-new": {
    title: "AI Engineering 3.0 Fellowship | Ayonaire Academy",
    description: "AI Engineering 3.0: Ayonaire's 12-month, job-focused AI engineering fellowship with real projects, job simulations and job placement support.",
  },
} as const;

export type SalesPageKey = keyof typeof SALES_PAGES;

export function salesPageMetadata(key: SalesPageKey): Metadata {
  return generateSEO({
    ...SALES_PAGES[key],
    canonical: `/${key}`,
    // Preview until the new site goes live.
    noIndex: true,
  });
}

export function SalesPage({ page }: { page: SalesPageKey }) {
  return <DesignPage contentDir={`content/sales/${page}`} />;
}
