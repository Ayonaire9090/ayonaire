import { cn } from "@/lib/utils";
import { CheckCircleIcon, LogoSlabs } from "../shared/icons";
import { RichText } from "../shared/rich-text";
import { CtaButton, CtaRow } from "./cta-button";
import { h2, reveal, slabs, wrap } from "./styles";
import type { ClassicOptinContent } from "./types";

export function AudienceSection({ audience }: { audience: ClassicOptinContent["audience"] }) {
  return (
    <section id="who" className="relative isolate overflow-x-clip pb-[clamp(110px,12vw,150px)] pt-[clamp(90px,10vw,130px)]">
      <LogoSlabs className={cn(slabs, "bottom-[clamp(140px,14vw,240px)] right-[clamp(-180px,-8vw,-60px)] [transform:rotate(-8deg)] max-[700px]:right-[-120px]")} />
      <div className={wrap}>
        <h2 data-reveal className={cn(reveal, h2)}>
          <RichText text="This Free Masterclass Is for You ==If You…==" />
        </h2>

        <ul className="mx-auto mt-[clamp(50px,6vw,68px)] grid max-w-[820px] list-none grid-cols-2 gap-x-[60px] gap-y-9 p-0 max-[760px]:max-w-[520px] max-[760px]:grid-cols-1 max-[760px]:gap-6">
          {audience.items.map((item) => (
            <li
              key={item}
              data-reveal
              className={cn(
                reveal,
                "grid grid-cols-[52px_minmax(0,1fr)] items-center gap-[22px] rounded-2xl border border-[var(--mc-border)] bg-white p-6 text-[17px] font-semibold leading-[1.7]",
                // alternate tilt; the odd one out at the end sits centred under the grid
                "[rotate:4deg] even:[rotate:-3.5deg] [&:last-child:nth-child(odd)]:col-span-full [&:last-child:nth-child(odd)]:w-[calc(50%-30px)] [&:last-child:nth-child(odd)]:justify-self-center [&:last-child:nth-child(odd)]:[rotate:-2deg]",
                "max-[760px]:[rotate:-1.6deg] max-[760px]:even:[rotate:1.6deg] max-[760px]:[&:last-child:nth-child(odd)]:w-auto",
                "max-[420px]:grid-cols-[40px_minmax(0,1fr)] max-[420px]:gap-4 max-[420px]:px-[18px] max-[420px]:py-5 max-[420px]:text-base",
              )}
            >
              <CheckCircleIcon className="size-[52px] text-[var(--mc-orange)] max-[420px]:size-10" />
              <span>
                <RichText text={item} />
              </span>
            </li>
          ))}
        </ul>

        <CtaRow>
          <CtaButton source="who-cta">{audience.ctaLabel}</CtaButton>
        </CtaRow>
      </div>
    </section>
  );
}
