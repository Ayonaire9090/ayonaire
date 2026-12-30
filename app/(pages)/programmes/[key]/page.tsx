import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { generateSEO } from "@/lib/seo";
import { DesignPage } from "@/components/design-page/design-page";
import { COURSE_KEYS, type CourseKey } from "@/lib/design-routes";

/** Course (fellowship) pages, rendered exactly from the approved designs. Sections: content/programmes/<key>/. */

const COURSE_NAMES: Record<CourseKey, string> = {
  "fs-aiml": "AI/ML Engineering Fellowship",
  agentic: "Agentic AI & AgentOps Fellowship",
  "genai-cloud": "GenAI & Agentic AI Engineering with Cloud Fellowship",
  "adv-prod-ai": "Advanced Production AI & LLM Engineering Fellowship",
  aifde: "AI Forward Deployed Engineering Fellowship",
  "ai-to-aifde": "AI Engineer to AI Forward Deployed Engineer (AIFDE) Fellowship",
  "swe-to-ai": "Software Engineer to AI Engineer Fellowship",
  "ai-sysdesign": "AI System Design & Infrastructure Engineering Fellowship",
  "ai-pm": "AI-First Product Management Fellowship",
  "data-analytics": "AI-Native Data Analytics & Agentic BI Engineering Fellowship",
  "data-eng": "AI-Native Data Engineering Fellowship",
  swe: "Software Engineering & AI-Native Development Fellowship",
  devops: "Cloud, DevOps, MLOps & AI-Native Engineering Fellowship",
  cyber: "AI-Native Cybersecurity, Ethical Hacking & Security Engineering Fellowship",
  "uiux-pm": "AI-Native UI/UX, SaaS Product Design & Product Management Fellowship",
  "genai-leaders": "Generative AI, Business Automation & AI Leadership Fellowship",
};

export const dynamicParams = false;

export function generateStaticParams() {
  return COURSE_KEYS.map((key) => ({ key }));
}

const isCourse = (key: string): key is CourseKey => (COURSE_KEYS as readonly string[]).includes(key);

export async function generateMetadata({ params }: { params: Promise<{ key: string }> }): Promise<Metadata> {
  const { key } = await params;
  if (!isCourse(key)) return {};
  const name = COURSE_NAMES[key];
  return generateSEO({
    title: `${name} | Ayonaire Academy`,
    description: `${name}: a live, instructor-led Ayonaire fellowship with real projects, proof of work and job placement support.`,
    canonical: `/programmes/${key}`,
    // Preview until the new site goes live.
    noIndex: true,
  });
}

export default async function CoursePage({ params }: { params: Promise<{ key: string }> }) {
  const { key } = await params;
  if (!isCourse(key)) notFound();
  return <DesignPage contentDir={`content/programmes/${key}`} preloadFonts={["/programmes/assets/fonts/jakarta.woff2"]} />;
}
