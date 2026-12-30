import { SitePage, sitePageMetadata } from "@/components/design-page/site-pages";

export const dynamic = "force-static";
export const metadata = sitePageMetadata("masterclasses");

export default function Page() {
  return <SitePage page="masterclasses" />;
}
