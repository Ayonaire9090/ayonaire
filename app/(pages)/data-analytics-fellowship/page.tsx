import { SalesPage, salesPageMetadata } from "@/components/design-page/sales-pages";

export const dynamic = "force-static";
export const metadata = salesPageMetadata("data-analytics-fellowship");

export default function Page() {
  return <SalesPage page="data-analytics-fellowship" />;
}
