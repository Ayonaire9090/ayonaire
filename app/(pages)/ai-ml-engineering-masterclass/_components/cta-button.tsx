"use client";

import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useRegistration } from "./registration-context";
import { reveal } from "./styles";

type CtaButtonProps = {
  children: ReactNode;
  /** Tracking label for the button that opened the form, e.g. "hero-cta". */
  source: string;
  /** Colour of the folded corner: match the section background behind the button. */
  foldColor?: string;
  className?: string;
};

/** Orange call-to-action with a folded corner. Every CTA on the page opens the registration form. */
export function CtaButton({ children, source, foldColor = "var(--mc-cream)", className }: CtaButtonProps) {
  const { open } = useRegistration();

  return (
    <button
      type="button"
      onClick={() => open(source)}
      style={{ "--fold": foldColor } as CSSProperties}
      className={cn(
        "group relative inline-flex min-h-[66px] max-w-full cursor-pointer items-center justify-center rounded-[18px] border-0 bg-[var(--mc-orange)] px-[42px] py-[18px] text-center font-[family-name:var(--font-rope)] text-[clamp(17px,1.5vw,20px)] font-extrabold leading-[1.25] text-white shadow-[0_18px_28px_-12px_rgba(40,20,10,.45)] transition-[background,translate] duration-200",
        "hover:-translate-y-0.5 hover:bg-[var(--mc-ink)] active:translate-y-px",
        "after:absolute after:-right-px after:-top-px after:size-7 after:rounded-tr-[18px] after:bg-[linear-gradient(225deg,var(--fold)_0_50%,#A9400F_50%)] after:shadow-[-3px_3px_5px_-2px_rgba(0,0,0,.25)] after:content-['']",
        "max-[600px]:min-h-[60px] max-[600px]:px-[26px] max-[600px]:py-4 max-[380px]:px-[22px] max-[380px]:py-[15px] max-[380px]:text-base",
        className,
      )}
    >
      {children}
      <span aria-hidden className="ml-2.5 inline-block flex-none transition-transform duration-200 group-hover:translate-x-1">
        →
      </span>
    </button>
  );
}

/** Centres a CTA with the standard spacing above it, and fades it in on scroll. */
export function CtaRow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div data-reveal className={cn(reveal, "mt-[clamp(48px,6vw,64px)] flex justify-center", className)}>
      {children}
    </div>
  );
}
