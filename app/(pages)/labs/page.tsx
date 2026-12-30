import { redirect } from "next/navigation";

/** /labs opens the Free Masterclasses page on its "Hands-On Workshops" (Build Labs) tab. */
export default function LabsPage() {
  redirect("/masterclasses?tab=workshops");
}
