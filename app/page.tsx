import type { Metadata } from "next";
import { generateOrganizationSchema, generateSEO } from "@/lib/seo";
import { DesignPage } from "@/components/design-page/design-page";
import ChatbotWrapper from "./ChatbotWrapper";

export const dynamic = "force-static";

export const metadata: Metadata = generateSEO({
  title: "Ayonaire Academy | Learn. Build. Get hired.",
  description:
    "Ayonaire Academy is a career-transition institution: live fellowships across five schools, real projects, proof of work and job placement support through Cavaliers OS.",
  keywords:
    "tech training, AI engineering, data analytics, software engineering, product management, fellowship, career transition",
  canonical: "/",
});

/** Homepage, rendered exactly from the approved design. Sections: content/home-preview/. */
export default function Home() {
  const organizationSchema = generateOrganizationSchema();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <DesignPage
        contentDir="content/home-preview"
        preloadFonts={["/home-preview/assets/fonts/plus-jakarta-sans-latin-wght-normal.woff2"]}
      />
      <ChatbotWrapper />
    </>
  );
}
