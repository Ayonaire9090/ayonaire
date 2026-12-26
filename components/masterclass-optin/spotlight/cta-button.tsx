"use client";

import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useRegistration } from "../shared/registration-context";

type CtaButtonProps = {
  children: ReactNode;
  source: string;
  /** Colour of the folded corner: match the background behind the button. */
  foldColor: string;
  /** Light button for dark/orange sections. */
  light?: boolean;
  className?: string;
};

/** Orange (or light) call-to-action with a folded corner. Opens the registration pop-up. */
export function CtaButton({ children, source, foldColor, light = false, className }: CtaButtonProps) {
  const { open } = useRegistration();
  return (
    <button
      type="button"
      onClick={() => open(source)}
      style={{ "--fold": foldColor } as CSSProperties}
      className={cn(
        "group relative inline-flex min-h-[66px] cursor-pointer items-center justify-center text-balance rounded-[18px] border-0 px-[42px] py-[18px] text-[clamp(17px,1.5vw,20px)] font-extrabold leading-[1.3] text-[#1C0D05] shadow-[0_18px_28px_-14px_rgba(40,20,10,.55)] transition-[background,color,translate] duration-200 hover:-translate-y-0.5",
        light ? "bg-[#FFF4EA] hover:bg-white" : "bg-[var(--sp-orange)] hover:bg-[#FF8443]",
        "after:absolute after:-right-px after:-top-px after:size-7 after:rounded-tr-[18px] after:bg-[linear-gradient(225deg,var(--fold)_0_50%,#A9400F_50%)] after:content-['']",
        "max-[700px]:min-h-[60px] max-[700px]:px-[26px] max-[700px]:py-4",
        className,
      )}
    >
      {children}
      <span aria-hidden className="ml-2.5 transition-transform duration-200 group-hover:translate-x-1">
        →
      </span>
    </button>
  );
}

export function CtaRow({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mt-[clamp(52px,6vw,72px)] flex justify-center", className)}>{children}</div>;
}
