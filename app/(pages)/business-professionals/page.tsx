import { SitePage, sitePageMetadata } from "@/components/design-page/site-pages";

export const dynamic = "force-static";
export const metadata = sitePageMetadata("business-professionals");

export default function Page() {
  return <SitePage page="business-professionals" />;
}
