import { SitePage, sitePageMetadata } from "@/components/design-page/site-pages";

export const dynamic = "force-static";
export const metadata = sitePageMetadata("our-process");

export default function Page() {
  return <SitePage page="our-process" />;
}
