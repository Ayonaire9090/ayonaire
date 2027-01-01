import { SalesPage, salesPageMetadata } from "@/components/design-page/sales-pages";

export const dynamic = "force-static";
export const metadata = salesPageMetadata("ai-product-management-fellowship-old");

export default function Page() {
  return <SalesPage page="ai-product-management-fellowship-old" />;
}
