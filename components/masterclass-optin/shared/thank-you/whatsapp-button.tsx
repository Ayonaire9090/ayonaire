"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type WhatsAppButtonProps = {
  /** Community invite link. While it's empty the button shows a preview notice instead of navigating. */
  href?: string;
  children: ReactNode;
  /** Icon shown before the label. */
  icon: ReactNode;
  /** Colour of the folded corner's front: match the background behind the button. */
  foldColor: string;
  /** Colour of the folded corner's back. */
  foldShade?: string;
  /** Classes for the button itself (colours, size, font). */
  className?: string;
  /** Classes for the wrapper (alignment, margin). */
  wrapperClassName?: string;
  noticeClassName?: string;
};

/** Link to the masterclass WhatsApp community, styled as the page's folded-corner CTA. */
export function WhatsAppButton({
  href,
  children,
  icon,
  foldColor,
  foldShade = "#A9400F",
  className,
  wrapperClassName,
  noticeClassName,
}: WhatsAppButtonProps) {
  const [notice, setNotice] = useState("");

  return (
    <div className={cn("flex flex-col items-center", wrapperClassName)}>
      <a
        href={href || "#"}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(e) => {
          if (href) return;
          e.preventDefault();
          setNotice("Preview only: the WhatsApp invite link hasn’t been added yet.");
        }}
        style={{ "--fold": foldColor, "--fold-shade": foldShade } as CSSProperties}
        className={cn(
          "group relative inline-flex items-center justify-center gap-3 text-balance text-center no-underline transition-[background-color,color,translate] duration-200 hover:-translate-y-0.5",
          "after:absolute after:-right-px after:-top-px after:size-7 after:rounded-tr-[18px] after:bg-[linear-gradient(225deg,var(--fold)_0_50%,var(--fold-shade)_50%)] after:content-['']",
          className,
        )}
      >
        {icon}
        {children}
        <span aria-hidden className="inline-block transition-transform duration-200 group-hover:translate-x-1">
          →
        </span>
      </a>
      {notice && (
        <p role="status" className={cn("mt-4 text-center text-[15px] font-bold leading-[1.6]", noticeClassName)}>
          {notice}
        </p>
      )}
    </div>
  );
}
