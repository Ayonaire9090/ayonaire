import { cn } from "@/lib/utils";
import { h2, highlight, reveal, slabs, wrap } from "./styles";
import { LogoSlabs, ZigEdge } from "./icons";
import { CtaButton, CtaRow } from "./cta-button";
import { masterclass } from "./content";

const facts = [
  { label: "date", value: masterclass.date },
  { label: "time", value: masterclass.time },
  { label: "venue", value: masterclass.venue },
  { label: "admission", value: masterclass.admission },
];

export function DetailsSection() {
  return (
    <section
      id="details"
      className="relative isolate overflow-x-clip bg-[linear-gradient(180deg,var(--mc-cream)_0%,var(--mc-cream-deep)_100%)] pb-[clamp(180px,17vw,240px)] pt-[clamp(100px,11vw,140px)] text-center"
    >
      <LogoSlabs className={cn(slabs, "right-[clamp(-180px,-8vw,-60px)] top-[clamp(80px,10vw,160px)] [transform:rotate(-6deg)] max-[700px]:right-[-120px]")} />
      <div className={wrap}>
        <h2 data-reveal className={cn(reveal, h2)}>
          And the <span className={highlight}>Beautiful Thing</span> About It?
        </h2>
        <p data-reveal className={cn(reveal, "mx-auto mt-6 max-w-[704px] text-[clamp(19px,2vw,25.9px)] font-medium leading-normal")}>
          You <span className="font-bold underline decoration-[1.5px] underline-offset-[5px]">don’t have to pay a dime</span> to attend.
        </p>
        <p data-reveal className={cn(reveal, "mx-auto mt-[22px] max-w-[672px] [&_strong]:font-extrabold")}>
          Join me for this <strong>free, live and hands-on masterclass</strong>, where you’ll discover{" "}
          <strong>what it takes to become a job-ready AI/ML Engineer</strong>, how to approach real-world engineering problems and{" "}
          <strong>how to position yourself for AI Engineering opportunities in 2027</strong>.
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
          Come with your laptop, come with your questions and come ready to learn.
        </p>
        <CtaRow className="mt-9">
          <CtaButton source="details-cta" foldColor="#F9E6D8">
            Yes! Reserve My Free Spot
          </CtaButton>
        </CtaRow>
        <p
          data-reveal
          className={cn(reveal, "mt-[clamp(40px,5vw,56px)] font-[family-name:var(--font-salt)] text-[clamp(20px,2.4vw,28px)] leading-[1.4] text-[var(--mc-orange)] [rotate:-2deg]")}
        >
          See you at the masterclass!
        </p>
      </div>

      <ZigEdge preserveAspectRatio="none" className="absolute inset-x-0 -bottom-px block h-[clamp(80px,11vw,170px)] w-full" />
    </section>
  );
}
