import Link from "next/link";
import { AuthHeader } from "@/components/auth";
import { Button } from "@/components/ui/button";

export default function AdminSignupPage() {
  return <>
    <AuthHeader title="Admin access" description="Admin accounts are created by invitation. Ask an existing administrator to invite you, then use the link in your email." className="mb-7" />
    <Button asChild className="w-full"><Link href="/auth/admin/signin">Sign in as admin</Link></Button>
  </>;
}
