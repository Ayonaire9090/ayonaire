import type { Metadata } from "next";
import { generateSEO } from "@/lib/seo";
import { DesignPage } from "./design-page";

/** Company pages converted from the approved designs. Sections: content/site/<key>/. */
const SITE_PAGES = {
  "our-story": {
    title: "Our Story | Ayonaire Academy",
    description: "How Ayonaire Academy started, why we exist and the people building a career-transition institution for tech.",
  },
  "our-process": {
    title: "Our Process | Ayonaire Academy",
    description: "How the Ayonaire career transition works: training, experience building, proof of work and job placement support.",
  },
  programmes: {
    title: "Programmes | Ayonaire Academy",
    description: "All 16 live, instructor-led Ayonaire fellowships across the Schools of AI, Data, Software Development, Engineering and Product.",
  },
  "corporate-training": {
    title: "Corporate Training | Ayonaire Academy",
    description: "AI and technology training for teams, built around your organisation's goals, tools and real work.",
  },
  "business-professionals": {
    title: "Business Professionals | Ayonaire Academy",
    description: "Practical AI and technology programmes for business professionals and leaders.",
  },
  "the-nucleus": {
    title: "The Nucleus | Ayonaire Academy",
    description: "The Nucleus: Ayonaire's community and hub for learners, alumni and practitioners.",
  },
  "industry-projects": {
    title: "Industry Projects | Ayonaire Academy",
    description: "Industry-grade projects Ayonaire learners build to gain real experience and proof of work.",
  },
  masterclasses: {
    title: "Free Masterclasses & Workshops | Ayonaire Academy",
    description: "Free live masterclasses and hands-on workshops where real tech professionals solve business problems, build projects and answer career questions.",
  },
  hackathons: {
    title: "Hackathons & Challenges | Ayonaire Academy",
    description: "Hackathons and challenges where Ayonaire learners solve real problems, compete and get noticed.",
  },
  alumni: {
    title: "Alumni Achievements | Ayonaire Academy",
    description: "Stories and achievements of Ayonaire graduates who moved into tech roles.",
  },
  about: {
    title: "About Us | Ayonaire Academy",
    description: "Ayonaire Academy is a career-transition institution helping people move into tech through live training, real experience and job placement support.",
  },
  contact: {
    title: "Contact Us | Ayonaire Academy",
    description: "Get in touch with Ayonaire Academy about enrolment, fellowships, corporate training and partnerships.",
  },
  blog: {
    title: "Blog | Ayonaire Academy",
    description: "Career guides, roadmaps and insights on AI, data, software and product careers from Ayonaire Academy.",
  },
  "become-an-instructor": {
    title: "Become an Instructor | Ayonaire Academy",
    description: "Teach with Ayonaire Academy: share your industry experience and help people transition into tech careers.",
  },
  scholarship: {
    title: "Scholarship | Ayonaire Academy",
    description: "Apply for an Ayonaire scholarship towards an eligible fellowship.",
  },
} as const;

export type SitePageKey = keyof typeof SITE_PAGES;
export const SITE_PAGE_KEYS = Object.keys(SITE_PAGES) as SitePageKey[];

export function sitePageMetadata(key: SitePageKey): Metadata {
  return generateSEO({
    ...SITE_PAGES[key],
    canonical: `/${key}`,
    // Preview until the new site goes live.
    noIndex: true,
  });
}

export function SitePage({ page }: { page: SitePageKey }) {
  return (
    <DesignPage
      contentDir={`content/site/${page}`}
      preloadFonts={["/site/assets/fonts/plus-jakarta-sans-latin-wght-normal.woff2"]}
    />
  );
}
