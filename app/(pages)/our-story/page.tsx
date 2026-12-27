import { SitePage, sitePageMetadata } from "@/components/design-page/site-pages";

export const dynamic = "force-static";
export const metadata = sitePageMetadata("our-story");

export default function Page() {
  return <SitePage page="our-story" />;
}
