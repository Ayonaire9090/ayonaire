import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { generateSEO } from "@/lib/seo";
import { getMasterclassSessions } from "@/lib/masterclass-sessions";
import { DesignPage } from "@/components/design-page/design-page";

/** A session page with its registration form: /masterclasses/<slug>. Content: content/site/masterclass-event/. */
export const dynamicParams = false;

export function generateStaticParams() {
  return getMasterclassSessions().map((s) => ({ slug: s.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = getMasterclassSessions().find((x) => x.slug === slug);
  if (!s) return {};
  const kind = s.kind === "workshop" ? "Build Lab" : "Free Masterclass";
  return generateSEO({
    title: `${s.title.replace(/\.$/, "")} | ${kind} | Ayonaire Academy`,
    description: `${kind}: ${s.title} Live online, free to join. Register to get the joining details.`,
    canonical: `/masterclasses/${slug}`,
    noIndex: true,
  });
}

export default async function MasterclassSessionPage({ params }: Props) {
  const { slug } = await params;
  if (!getMasterclassSessions().some((s) => s.slug === slug)) notFound();
  return (
    <DesignPage
      contentDir="content/site/masterclass-event"
      preloadFonts={["/site/assets/fonts/plus-jakarta-sans-latin-wght-normal.woff2"]}
    />
  );
}
