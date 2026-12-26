import type { Metadata } from "next";
import { generateSEO } from "@/lib/seo";
import { ClassicOptinPage } from "@/components/masterclass-optin/classic/classic-optin-page";
import { aiMlMasterclass } from "./content";
import { ThumbnailArt } from "./_art/thumbnail-art";

export const metadata: Metadata = generateSEO({
  title: "Free AI/ML Engineering Masterclass",
  description:
    "Join a free, live and hands-on masterclass on how to become the kind of AI/ML Engineer companies actually want to hire in 2027: the roles, the roadmap, the projects and how to get hired.",
  keywords: "AI engineering masterclass, machine learning engineer, AI/ML career, free AI training, Ayonaire",
  canonical: "/ai-ml-engineering-masterclass",
});

export default function AiMlEngineeringMasterclassPage() {
  return <ClassicOptinPage content={aiMlMasterclass} thumbnailArt={<ThumbnailArt />} />;
}
