import { SalesPage, salesPageMetadata } from "@/components/design-page/sales-pages";

export const dynamic = "force-static";
export const metadata = salesPageMetadata("ai-engineering-3-new");

export default function Page() {
  return <SalesPage page="ai-engineering-3-new" />;
}
