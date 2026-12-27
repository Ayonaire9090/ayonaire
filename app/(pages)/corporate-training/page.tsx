import { SitePage, sitePageMetadata } from "@/components/design-page/site-pages";

export const dynamic = "force-static";
export const metadata = sitePageMetadata("corporate-training");

export default function Page() {
  return <SitePage page="corporate-training" />;
}
