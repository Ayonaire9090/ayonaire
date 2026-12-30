import { SitePage, sitePageMetadata } from "@/components/design-page/site-pages";

export const dynamic = "force-static";
export const metadata = sitePageMetadata("industry-projects");

export default function Page() {
  return <SitePage page="industry-projects" />;
}
