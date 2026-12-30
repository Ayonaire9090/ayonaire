import type { CSSProperties, ReactNode } from "react";
import { melodrama, rope, salt } from "@/app/fonts";
import { cn } from "@/lib/utils";
import { PageFooter } from "../page-footer";

const theme = {
  "--sp-cream": "#FFF7F0",
  "--sp-peach": "#FBE3D1",
  "--sp-ink": "#1C1512",
  "--sp-heading": "#331709",
  "--sp-muted": "#6B5548",
  "--sp-orange": "#F46720",
  "--sp-rust": "#B8450F",
} as CSSProperties;

/** Page frame for the spotlight-style thank-you pages (AI PM, AI FDE): theme, fonts, sign-off and footer. */
export function SpotlightThankYouShell({ children }: { children: ReactNode }) {
  return (
    <div
      style={theme}
      className={cn(
        melodrama.variable,
        rope.variable,
        salt.variable,
        "overflow-x-clip bg-[var(--sp-cream)] font-[family-name:var(--font-rope)] text-[17px] leading-[1.85] text-[var(--sp-ink)] antialiased [&_b]:font-extrabold",
      )}
    >
      {children}
      <PageFooter />
    </div>
  );
}

/** "We’re excited to have you join us" sign-off. */
export function ByeSection({ className, seeClassName, teamClassName }: { className?: string; seeClassName?: string; teamClassName?: string }) {
  return (
    <section className={cn("relative px-6 py-[clamp(80px,9vw,120px)] text-center", className)}>
      <p>
        We’re <b>excited to have you</b> join us.
      </p>
      <p className={cn("font-[family-name:var(--font-salt)] text-[clamp(21px,3vw,38px)] leading-[1.6] text-[var(--sp-rust)]", seeClassName)}>
        See you at the masterclass!
      </p>
      <p className={cn("font-[family-name:var(--font-melodrama)] font-medium text-[var(--sp-heading)]", teamClassName, "leading-[1.3]")}>
        The Ayonaire Academy Team.
      </p>
    </section>
  );
}
