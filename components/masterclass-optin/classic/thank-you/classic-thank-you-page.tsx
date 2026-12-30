import type { CSSProperties } from "react";
import { melodrama, rope, salt } from "@/app/fonts";
import { cn } from "@/lib/utils";
import { RevealOnScroll } from "../../shared/reveal-on-scroll";
import { PageFooter } from "../page-footer";
import { reveal } from "../styles";
import { DateSection } from "./date-section";
import { FreebiesSection } from "./freebies-section";
import { HeroSection } from "./hero-section";
import { ThankYouKeyframes } from "./keyframes";
import type { ClassicThankYouContent } from "./types";

const theme = {
  "--mc-cream": "#FCF1E8",
  "--mc-cream-deep": "#F7DECB",
  "--mc-heading": "#3A1C10",
  "--mc-ink": "#1C1512",
  "--mc-muted": "#8A6E5C",
  "--mc-orange": "#F46720",
  "--mc-orange-dark": "#C24E14",
  "--mc-border": "#EBC3A5",
} as CSSProperties;

/**
 * "Classic" masterclass thank-you page, shown after someone registers:
 * pushes them to the WhatsApp community, lists the freebies and shows the date.
 * Used by the AI/ML Engineering and Data Analytics masterclasses.
 */
export function ClassicThankYouPage({ content }: { content: ClassicThankYouContent }) {
  return (
    <div
      style={theme}
      className={cn(
        melodrama.variable,
        rope.variable,
        salt.variable,
        "overflow-x-clip bg-[var(--mc-cream)] font-[family-name:var(--font-rope)] text-[17px] leading-[1.9] text-[var(--mc-ink)] antialiased",
      )}
    >
      <ThankYouKeyframes />
      <HeroSection note={content.heroNote} whatsappUrl={content.whatsappUrl} />
      <main>
        <FreebiesSection gifts={content.gifts} whatsappUrl={content.whatsappUrl} />
        <DateSection lead={content.dateLead} event={content.event} whatsappUrl={content.whatsappUrl} />
        <section className="pb-[clamp(90px,10vw,120px)] text-center">
          <div data-reveal className={cn(reveal, "mx-auto max-w-[1000px] px-6")}>
            <p className="text-lg font-medium leading-[1.9]">
              We’re <strong className="font-extrabold">excited to have you</strong> join us.
            </p>
            <p className="mb-[26px] mt-[18px] rotate-[-2deg] font-[family-name:var(--font-salt)] text-[clamp(22px,2.6vw,30px)] leading-[1.4] text-[var(--mc-orange)]">
              See you at the masterclass!
            </p>
            <p className="font-[family-name:var(--font-melodrama)] text-[clamp(24px,2.4vw,30px)] font-medium leading-[1.3] text-[var(--mc-heading)]">
              The Ayonaire Academy Team.
            </p>
          </div>
        </section>
      </main>
      <PageFooter />
      <RevealOnScroll />
    </div>
  );
}
