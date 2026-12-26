import { cn } from "@/lib/utils";
import { RichText } from "../shared/rich-text";
import { CtaButton, CtaRow } from "./cta-button";
import { SlabEdge } from "./icons";
import { PlusToggle } from "./plus-toggle";
import { edge, h2, hand, section, wrap } from "./styles";
import type { LessonTone, SpotlightOptinContent } from "./types";

// Card colours: varied down the grid so the section doesn't read as one repeated card.
const tones: Record<LessonTone, { card: string; num: string; toggle?: string }> = {
  white: { card: "bg-white", num: "text-[var(--sp-rust)]" },
  dark: { card: "bg-[#2A1911] text-[#FBEDE3]", num: "text-[#FFA468]", toggle: "bg-[var(--sp-orange)]" },
  peach: { card: "bg-[linear-gradient(135deg,#FFD0AC,#FFE9D8_70%)]", num: "text-[var(--sp-rust)]" },
  orange: { card: "bg-[var(--sp-orange)] text-[#1C0D05]", num: "text-[#1C0D05]" },
};

export function LearnSection({ learn }: { learn: SpotlightOptinContent["learn"] }) {
  return (
    <section id="learn" className={cn(section, "bg-[linear-gradient(var(--sp-cream),var(--sp-peach)_30%)] pb-[clamp(190px,20vw,290px)]")}>
      <div className={wrap}>
        <div className="text-center">
          <p className={hand}>In this free live masterclass…</p>
          <h2 className={h2}>In This Session, You’ll Learn:</h2>
        </div>

        <ol className="mt-[clamp(48px,5vw,68px)] grid grid-cols-2 gap-[22px] max-[860px]:grid-cols-1 max-[860px]:gap-4">
          {learn.lessons.map((lesson, i) => {
            const tone = tones[lesson.tone];
            return (
              <li key={lesson.title} className="grid">
                <details className={cn("group rounded-3xl", tone.card)}>
                  <summary className="grid min-h-[150px] cursor-pointer list-none grid-cols-[auto_minmax(0,1fr)_44px] items-center gap-5 rounded-3xl p-[26px] [&::-webkit-details-marker]:hidden max-[700px]:grid-cols-[minmax(0,1fr)_44px] max-[700px]:gap-x-3.5 max-[700px]:gap-y-2 max-[700px]:px-[22px] max-[700px]:pb-6 max-[700px]:pt-5">
                    <span aria-hidden className={cn("font-[family-name:var(--font-salt)] text-4xl leading-[1.5] [rotate:-5deg] max-[700px]:row-start-1 max-[700px]:text-[30px]", tone.num)}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-pretty text-lg font-bold leading-[1.55] max-[700px]:col-span-full max-[700px]:mt-1.5 max-[700px]:max-w-[28ch]">{lesson.title}</span>
                    <PlusToggle className={cn("max-[700px]:col-start-2 max-[700px]:row-start-1", tone.toggle)} />
                  </summary>
                  <p className="max-w-[48ch] px-[26px] pb-[30px] text-[17px] max-[700px]:max-w-[32ch] max-[700px]:px-[22px] max-[700px]:pb-7">
                    <RichText text={lesson.body} />
                  </p>
                </details>
              </li>
            );
          })}
        </ol>

        <CtaRow>
          <CtaButton source="learn-cta" foldColor="var(--sp-peach)">
            {learn.ctaLabel}
          </CtaButton>
        </CtaRow>
      </div>
      <SlabEdge fill="var(--sp-ink)" flipped className={edge} />
    </section>
  );
}
