"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { LogoSlabs } from "../../shared/icons";
import { RichText } from "../../shared/rich-text";
import { h2, hand, reveal } from "../styles";
import { ClassicCta } from "./cta";
import { CheckCircle } from "./hero-section";

const VISIBLE = 4;

export function FreebiesSection({ gifts, whatsappUrl }: { gifts: string[]; whatsappUrl: string }) {
  const [open, setOpen] = useState(false);
  const hidden = gifts.length - VISIBLE;

  return (
    <section
      id="freebies"
      className="relative isolate overflow-x-clip bg-[linear-gradient(180deg,#FCF1E8_0%,#F7DECB_100%)] pb-[clamp(110px,12vw,150px)] pt-[clamp(80px,9vw,120px)]"
    >
      <LogoSlabs className="pointer-events-none absolute left-[clamp(-200px,-9vw,-70px)] top-[clamp(60px,8vw,140px)] -z-10 h-auto w-[clamp(300px,40vw,620px)] -scale-x-100 rotate-[8deg] opacity-[.07] max-[700px]:left-[-130px] max-[700px]:w-[300px] [&_path]:fill-[#F46720]" />
      <div className="mx-auto max-w-[1000px] px-6">
        <p data-reveal className={cn(reveal, hand, "mx-auto mb-[22px]")}>but wait…</p>
        <h2 data-reveal className={cn(reveal, h2, "max-w-[820px]")}>
          <RichText text="Don’t Miss Out on the ==Freebies & Bonuses== We’ve Prepared for You!" />
        </h2>
        <p data-reveal className={cn(reveal, "mx-auto mt-8 max-w-[620px] text-center text-[clamp(18px,1.7vw,21px)] font-medium leading-[1.9]")}>
          Join our <strong className="font-extrabold">official WhatsApp community</strong> so you don’t miss out on:
        </p>

        <ul
          id="mc-gifts"
          className="mx-auto mt-[clamp(48px,6vw,64px)] grid max-w-[860px] list-none grid-cols-2 gap-x-12 gap-y-[30px] p-0 max-[760px]:max-w-[520px] max-[760px]:grid-cols-1 max-[760px]:gap-[22px]"
        >
          {gifts.map((gift, i) => {
            const extra = i >= VISIBLE;
            if (extra && !open) return null;
            return (
              <li
                key={gift}
                data-reveal={extra ? undefined : true}
                className={cn(
                  "grid grid-cols-[48px_minmax(0,1fr)] items-center gap-5 rounded-2xl border border-[var(--mc-border)] bg-white px-6 py-[22px] text-[17px] font-medium leading-[1.7] shadow-[0_22px_44px_-36px_rgba(90,40,10,.5)]",
                  "rotate-[-2.4deg] even:rotate-[2.2deg] max-[760px]:rotate-[-1.4deg] max-[760px]:even:rotate-[1.4deg]",
                  extra ? "animate-[mc-rise_.5s_ease_both]" : reveal,
                )}
              >
                <CheckCircle className="size-12 text-[var(--mc-orange)]" />
                <span>
                  <RichText text={gift} strongClassName="text-[var(--mc-heading)]" />
                </span>
              </li>
            );
          })}
        </ul>

        {hidden > 0 && (
          <div data-reveal className={cn(reveal, "mt-9 flex justify-center")}>
            <button
              type="button"
              aria-expanded={open}
              aria-controls="mc-gifts"
              onClick={() => setOpen((v) => !v)}
              className="group inline-flex min-h-12 cursor-pointer items-center gap-3 rounded-full border-[1.5px] border-[var(--mc-heading)] bg-transparent py-2.5 pl-3 pr-5 text-[15px] font-bold text-[var(--mc-heading)] transition-colors duration-200 hover:bg-[var(--mc-heading)] hover:text-white"
            >
              <b
                aria-hidden
                className={cn(
                  "grid size-7 place-items-center rounded-full bg-[var(--mc-orange)] text-xl font-bold leading-none text-white transition-transform duration-300",
                  open && "rotate-45",
                )}
              >
                +
              </b>
              <span>{open ? "Show less" : `See ${hidden} more`}</span>
            </button>
          </div>
        )}

        <p data-reveal className={cn(reveal, "mx-auto mt-[clamp(48px,6vw,60px)] max-w-[640px] text-center text-[clamp(17px,1.6vw,20px)] font-medium leading-[1.85]")}>
          We’ll be sharing some <strong className="font-extrabold">exciting resources in the community before the masterclass</strong>, and you don’t want to miss out!
        </p>
        <div data-reveal className={reveal}>
          <ClassicCta href={whatsappUrl} foldColor="#F8E4D3" wrapperClassName="mt-[clamp(48px,6vw,64px)]">
            Yes! Take me to the WhatsApp community
          </ClassicCta>
        </div>
      </div>
    </section>
  );
}
