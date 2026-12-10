"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuthStore } from "@/store/auth.store";
import { AppLoadingSpinner } from "../app-loaing-spinner";
import { normalizeDashboardRole } from "@/lib/auth/roles";

interface GuestGuardProps {
  children: React.ReactNode;
}

export function GuestGuard({ children }: GuestGuardProps) {
  const router = useRouter();
  const pathname = usePathname();
  const token = useAuthStore((state) => state.token);
  const user = useAuthStore((state) => state.user);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (!isHydrated) return;

    if (token && user && pathname !== "/auth/instructor/complete-profile") {
      const applying = pathname === "/auth/instructor/signin" && new URLSearchParams(window.location.search).get("apply") === "1" && normalizeDashboardRole(user.role) === "student";
      router.replace(applying ? "/auth/instructor/complete-profile" : `/dashboard/${normalizeDashboardRole(user.role)}`);
    }
  }, [isHydrated, token, user, router, pathname]);

  if (!isHydrated) {
    return <AppLoadingSpinner />;
  }

  // If the user is logged in, show a spinner while redirecting
  if (token && user && pathname !== "/auth/instructor/complete-profile") {
    return <AppLoadingSpinner />;
  }

  return <>{children}</>;
}
