"use client";

import { Toaster } from "sonner";
import { CircleCheck, CircleAlert, Info, TriangleAlert, LoaderCircle } from "lucide-react";
import type { ReactNode } from "react";

function ToastIcon({ children, loading = false }: { children: ReactNode; loading?: boolean }) {
  return <span className="ayonaire-toast-symbol">
    <span className={loading ? "ayonaire-toast-spinner" : undefined}>{children}</span>
  </span>;
}

export function AyonaireToaster() {
  return <Toaster position="bottom-right" closeButton expand visibleToasts={4} duration={4500} className="ayonaire-toaster" toastOptions={{ classNames: { toast: "ayonaire-toast", title: "ayonaire-toast-title", description: "ayonaire-toast-description", closeButton: "ayonaire-toast-close", actionButton: "ayonaire-toast-action", cancelButton: "ayonaire-toast-cancel" } }} icons={{
    success: <ToastIcon><CircleCheck size={22} strokeWidth={2} /></ToastIcon>,
    error: <ToastIcon><CircleAlert size={22} strokeWidth={2} /></ToastIcon>,
    warning: <ToastIcon><TriangleAlert size={22} strokeWidth={2} /></ToastIcon>,
    info: <ToastIcon><Info size={22} strokeWidth={2} /></ToastIcon>,
    loading: <ToastIcon loading><LoaderCircle size={22} strokeWidth={2} /></ToastIcon>,
  }} />;
}
