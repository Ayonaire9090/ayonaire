import { permanentRedirect } from "next/navigation";

/** The new design calls this page "Business Professionals"; old links to /business go there. */
export default function BusinessPage() {
  permanentRedirect("/business-professionals");
}
