import type { Metadata } from "next";
import { generateSEO } from "@/lib/seo";
import { DesignPage } from "@/components/design-page/design-page";

export const dynamic = "force-static";

export const metadata: Metadata = generateSEO({
  title: "Ayonaire Academy | Learn. Build. Get hired.",
  description:
    "Ayonaire Academy is a career-transition institution: live fellowships across five schools, real projects, proof of work and job placement support through Cavaliers OS.",
  canonical: "/home-preview",
  noIndex: true,
});

/** New homepage (preview), rendered exactly from the approved design. Sections: content/home-preview/. */
export default function HomePreviewPage() {
  return (
    <DesignPage
      contentDir="content/home-preview"
      preloadFonts={["/home-preview/assets/fonts/plus-jakarta-sans-latin-wght-normal.woff2"]}
    />
  );
}
