import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { WhatsAppIcon } from "../../shared/thank-you/icons";
import { WhatsAppButton } from "../../shared/thank-you/whatsapp-button";

type ClassicCtaProps = {
  href: string;
  children: ReactNode;
  /** Background behind the button, for the folded corner. */
  foldColor: string;
  /** Hero variant: turns white on hover instead of dark. */
  onDark?: boolean;
  wrapperClassName?: string;
  noticeClassName?: string;
};

export function ClassicCta({ href, children, foldColor, onDark, wrapperClassName, noticeClassName }: ClassicCtaProps) {
  return (
    <WhatsAppButton
      href={href}
      icon={<WhatsAppIcon className="size-6 flex-none" />}
      foldColor={foldColor}
      wrapperClassName={wrapperClassName}
      noticeClassName={noticeClassName}
      className={cn(
        "min-h-[68px] rounded-[18px] bg-[var(--mc-orange)] px-10 py-[18px] text-[clamp(16px,1.5vw,19px)] font-extrabold uppercase leading-[1.25] tracking-[.01em] text-white shadow-[0_18px_28px_-12px_rgba(40,20,10,.45)]",
        "after:shadow-[-3px_3px_5px_-2px_rgba(0,0,0,.25)]",
        "max-[600px]:min-h-[62px] max-[600px]:w-full max-[600px]:px-6 max-[600px]:py-4",
        onDark ? "hover:bg-white hover:text-[var(--mc-ink)]" : "hover:bg-[var(--mc-ink)]",
      )}
    >
      {children}
    </WhatsAppButton>
  );
}
