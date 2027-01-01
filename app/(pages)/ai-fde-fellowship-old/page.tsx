import { SalesPage, salesPageMetadata } from "@/components/design-page/sales-pages";

export const dynamic = "force-static";
export const metadata = salesPageMetadata("ai-fde-fellowship-old");

export default function Page() {
  return <SalesPage page="ai-fde-fellowship-old" />;
}
