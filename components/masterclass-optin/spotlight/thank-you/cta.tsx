import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { WhatsAppButton } from "../../shared/thank-you/whatsapp-button";

type SpotlightCtaProps = {
  href: string;
  children: ReactNode;
  icon: ReactNode;
  /** Background behind the button, for the folded corner. */
  foldColor: string;
  foldShade?: string;
  /** Cream button for the orange "Save the Date" band. */
  light?: boolean;
  wrapperClassName?: string;
  noticeClassName?: string;
};

export function SpotlightCta({ href, children, icon, foldColor, foldShade, light, wrapperClassName, noticeClassName }: SpotlightCtaProps) {
  return (
    <WhatsAppButton
      href={href}
      icon={icon}
      foldColor={foldColor}
      foldShade={foldShade}
      wrapperClassName={wrapperClassName}
      noticeClassName={noticeClassName}
      className={cn(
        "min-h-[66px] rounded-[18px] px-[42px] py-[18px] text-[clamp(17px,1.5vw,20px)] font-extrabold leading-[1.3] text-[#1C0D05] shadow-[0_18px_28px_-14px_rgba(40,20,10,.55)]",
        "max-[700px]:min-h-[60px] max-[700px]:px-[22px] max-[700px]:py-4 max-[700px]:text-base",
        light ? "bg-[#FFF4EA] hover:bg-white" : "bg-[var(--sp-orange)] hover:bg-[#FF8443]",
      )}
    >
      {children}
    </WhatsAppButton>
  );
}
