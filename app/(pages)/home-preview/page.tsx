import { permanentRedirect } from "next/navigation";

/** The new homepage now lives at "/". Old preview links go there. */
export default function HomePreviewPage() {
  permanentRedirect("/");
}
