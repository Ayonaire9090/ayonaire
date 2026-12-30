import { cn } from "@/lib/utils";
import { LogoSlabs, ZigEdgeFlipped } from "../shared/icons";
import { RichText } from "../shared/rich-text";
import { CtaButton, CtaRow } from "./cta-button";
import { edge, h2, hand, reveal, slabs, wrap } from "./styles";
import type { ClassicOptinContent } from "./types";

export function LearnSection({ learn }: { learn: ClassicOptinContent["learn"] }) {
  const { lessons, lessonValue, totalValue } = learn;
  return (
    <section
      id="learn"
      className="relative isolate overflow-x-clip bg-[linear-gradient(180deg,var(--mc-cream)_0%,var(--mc-cream-deep)_100%)] pb-[clamp(190px,18vw,250px)] pt-[clamp(100px,11vw,140px)]"
    >
      <LogoSlabs className={cn(slabs, "bottom-[clamp(140px,14vw,240px)] right-[clamp(-180px,-8vw,-60px)] [transform:rotate(-8deg)] max-[700px]:right-[-120px]")} />
      <div className={wrap}>
        <div data-reveal className={cn(reveal, "mx-auto max-w-[820px] text-center")}>
          <p className={cn(hand, "mx-auto mb-[18px]")}>{learn.kicker}</p>
          <h2 className={h2}>
            <RichText text="Here’s What I’ll Be ==Revealing to You…==" />
          </h2>
        </div>

        <ol className="mx-auto mt-[clamp(110px,12vw,150px)] grid max-w-[780px] list-none gap-[clamp(150px,16vw,190px)] p-0">
          {lessons.map((lesson, i) => (
            <li
              key={lesson.title}
              data-reveal
              className={cn(
                reveal,
                "relative rounded-[26px] border border-[#EADBCD] bg-white px-[clamp(22px,5vw,56px)] pb-[clamp(32px,5vw,52px)] pt-[clamp(92px,10vw,112px)] shadow-[0_30px_60px_-44px_rgba(60,30,10,.4)] max-[600px]:rounded-[20px] max-[600px]:pt-[84px]",
              )}
            >
              {/* orange line joining this card to the one above */}
              {i > 0 && (
                <span
                  aria-hidden
                  className="absolute bottom-full left-1/2 -z-10 -ml-[1.5px] h-[clamp(150px,16vw,190px)] w-[3px] bg-[var(--mc-orange)]"
                />
              )}
              <span
                aria-hidden
                className="pointer-events-none absolute left-[clamp(14px,2.4vw,28px)] top-0 -translate-y-1/2 whitespace-nowrap font-[family-name:var(--font-salt)] text-[clamp(84px,9vw,118px)] leading-[1.2] text-[var(--mc-orange)] [rotate:-5deg] max-[600px]:left-2.5 max-[600px]:text-[72px] max-[380px]:text-[64px]"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="pointer-events-none absolute right-[clamp(18px,3vw,34px)] top-0 m-0 flex -translate-y-[82%] items-baseline gap-2.5 whitespace-nowrap max-[600px]:right-3.5 max-[380px]:gap-[7px]">
                <b className="font-[family-name:var(--font-melodrama)] text-[clamp(40px,4.4vw,52px)] font-medium leading-none tracking-[-.01em] text-[var(--mc-orange)] max-[600px]:text-4xl max-[380px]:text-[32px]">
                  {lessonValue}
                </b>
                <small className="text-[12.5px] font-extrabold uppercase leading-none tracking-[.16em] text-[#7A6656] max-[600px]:text-[11px] max-[600px]:tracking-[.12em]">
                  Value
                </small>
              </p>
              <h3 className="mb-[.55em] text-balance font-[family-name:var(--font-melodrama)] text-[clamp(25px,3vw,36px)] font-medium leading-[1.22] text-[var(--mc-heading)]">
                {lesson.title}
              </h3>
              <p className="text-[clamp(16.5px,1.5vw,18px)] leading-[1.85] text-[#3d332c]">
                <RichText text={lesson.body} />
              </p>
            </li>
          ))}
        </ol>

        <p
          data-reveal
          className={cn(
            reveal,
            "mx-auto mt-[clamp(70px,8vw,96px)] text-center font-[family-name:var(--font-salt)] text-[clamp(16px,1.6vw,19px)] leading-normal text-[var(--mc-orange-dark)] [rotate:-1.5deg]",
          )}
        >
          total value of everything you’ll learn
          <b className="mt-1.5 block font-[family-name:var(--font-melodrama)] text-[clamp(30px,3.4vw,42px)] font-medium leading-[1.1] text-[var(--mc-heading)] [rotate:1.5deg]">
            <s className="decoration-[var(--mc-orange)] decoration-2">{totalValue}</s> Yours Free
          </b>
        </p>

        <CtaRow>
          <CtaButton source="learn-cta" foldColor="var(--mc-cream-deep)">
            {learn.ctaLabel}
          </CtaButton>
        </CtaRow>
      </div>

      <ZigEdgeFlipped preserveAspectRatio="none" className={edge} />
    </section>
  );
}
