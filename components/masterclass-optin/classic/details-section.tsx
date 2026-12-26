import { cn } from "@/lib/utils";
import { LogoSlabs, ZigEdge } from "../shared/icons";
import { RichText } from "../shared/rich-text";
import { TBA, type MasterclassEvent } from "../shared/types";
import { CtaButton, CtaRow } from "./cta-button";
import { edge, h2, reveal, slabs, wrap } from "./styles";
import type { ClassicOptinContent } from "./types";

type DetailsSectionProps = { details: ClassicOptinContent["details"]; event: MasterclassEvent };

export function DetailsSection({ details, event }: DetailsSectionProps) {
  const facts = [
    { label: "date", value: event.date || TBA },
    { label: "time", value: event.time || TBA },
    { label: "venue", value: event.venue },
    { label: "admission", value: event.admission },
  ];

  return (
    <section
      id="details"
      className="relative isolate overflow-x-clip bg-[linear-gradient(180deg,var(--mc-cream)_0%,var(--mc-cream-deep)_100%)] pb-[clamp(180px,17vw,240px)] pt-[clamp(100px,11vw,140px)] text-center"
    >
      <LogoSlabs className={cn(slabs, "right-[clamp(-180px,-8vw,-60px)] top-[clamp(80px,10vw,160px)] [transform:rotate(-6deg)] max-[700px]:right-[-120px]")} />
      <div className={wrap}>
        <h2 data-reveal className={cn(reveal, h2)}>
          <RichText text="And the ==Beautiful Thing== About It?" />
        </h2>
        <p data-reveal className={cn(reveal, "mx-auto mt-6 max-w-[704px] text-[clamp(19px,2vw,25.9px)] font-medium leading-normal")}>
          <RichText text="You __don’t have to pay a dime__ to attend." />
        </p>
        <p data-reveal className={cn(reveal, "mx-auto mt-[22px] max-w-[672px]")}>
          <RichText text={details.intro} />
        </p>

        <ul data-reveal className={cn(reveal, "mx-auto mt-12 grid max-w-[900px] list-none grid-cols-4 gap-4 p-0 max-[760px]:grid-cols-2 max-[380px]:gap-3")}>
          {facts.map((fact) => (
            <li
              key={fact.label}
              className="rounded-2xl border border-[var(--mc-border)] bg-white px-4 py-[18px] [rotate:-1.8deg] even:[rotate:1.6deg] max-[380px]:px-3 max-[380px]:py-4"
            >
              <small className="mb-1.5 block font-[family-name:var(--font-salt)] text-[13px] lowercase leading-[1.3] text-[var(--mc-orange-dark)]">
                {fact.label}
              </small>
              <b className="font-[family-name:var(--font-melodrama)] text-[clamp(19px,1.8vw,22px)] font-medium leading-[1.25] text-[var(--mc-heading)] max-[380px]:text-lg">
                {fact.value}
              </b>
            </li>
          ))}
        </ul>

        <p data-reveal className={cn(reveal, "mx-auto mt-11 max-w-[640px] text-[clamp(18px,1.6vw,20px)] font-extrabold leading-normal text-[var(--mc-heading)]")}>
          {details.closing}
        </p>
        <CtaRow className="mt-9">
          <CtaButton source="details-cta" foldColor="#F9E6D8">
            {details.ctaLabel}
          </CtaButton>
        </CtaRow>
        <p
          data-reveal
          className={cn(reveal, "mt-[clamp(40px,5vw,56px)] font-[family-name:var(--font-salt)] text-[clamp(20px,2.4vw,28px)] leading-[1.4] text-[var(--mc-orange)] [rotate:-2deg]")}
        >
          See you at the masterclass!
        </p>
      </div>

      <ZigEdge preserveAspectRatio="none" className={edge} />
    </section>
  );
}
