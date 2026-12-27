"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { RichText } from "@/components/masterclass-optin/shared/rich-text";
import { WhatsAppIcon } from "@/components/masterclass-optin/shared/thank-you/icons";
import { SlabEdge } from "@/components/masterclass-optin/spotlight/icons";
import { PlusToggle } from "@/components/masterclass-optin/spotlight/plus-toggle";
import { edge, h2 } from "@/components/masterclass-optin/spotlight/styles";
import { SpotlightCta } from "@/components/masterclass-optin/spotlight/thank-you/cta";
import type { GiftTone, PmGift } from "../content";
import { giftIcons } from "./icons";

const VISIBLE = 6;

const tones: Record<GiftTone, { card: string; icon: string; plus?: string }> = {
  white: { card: "bg-white", icon: "text-[var(--sp-rust)]" },
  dark: { card: "bg-[#2A1911] text-[#FBEDE3]", icon: "text-[#FFA468]", plus: "bg-[var(--sp-orange)]" },
  orange: { card: "bg-[var(--sp-orange)] text-[#1C0D05]", icon: "text-[#1C0D05]" },
  peach: { card: "bg-[linear-gradient(135deg,#FFC79C,#FFEBDB_75%)]", icon: "text-[var(--sp-rust)]" },
};

const face =
  "relative grid min-h-[236px] list-none content-between gap-[34px] rounded-3xl p-7 max-[700px]:min-h-0 max-[700px]:gap-[18px] max-[700px]:px-[22px] max-[700px]:py-6";
const iconSize = "size-[58px] max-[700px]:size-[46px]";

export function FreebiesSection({ gifts, whatsappUrl }: { gifts: PmGift[]; whatsappUrl: string }) {
  const [all, setAll] = useState(false);
  const hidden = gifts.length - VISIBLE;

  return (
    <section
      id="freebies"
      className="relative bg-[linear-gradient(var(--sp-cream),var(--sp-peach)_40%)] px-6 pb-[clamp(170px,19vw,280px)] pt-[clamp(60px,6vw,90px)] [&_p]:text-pretty"
    >
      <div className="mx-auto max-w-[1140px]">
        <div className="text-center">
          <h2 className={h2}>
            <RichText text="But Wait… Don’t Miss[m] Out on the Freebies[d][m] & Bonuses We’ve[m] Prepared for You!" />
          </h2>
          <p className="mx-auto mt-[26px] max-w-[40ch] text-[clamp(18px,1.6vw,21px)] max-[700px]:max-w-[25ch]">
            Join our <b>official WhatsApp community</b> so you don’t miss out on:
          </p>
        </div>

        <ul
          id="pm-gifts"
          className="mt-[clamp(48px,5vw,68px)] grid list-none grid-cols-3 gap-5 p-0 max-[940px]:grid-cols-2 max-[700px]:grid-cols-1 max-[700px]:gap-3.5"
        >
          {gifts.map((gift, i) => {
            if (i >= VISIBLE && !all) return null;
            const tone = tones[gift.tone];
            const Icon = giftIcons[i];
            const icon = <Icon className={cn(iconSize, tone.icon)} />;
            const text = (
              <span className="max-w-[27ch]">
                <RichText text={gift.text} />
              </span>
            );
            return (
              <li key={gift.text} className={cn("rounded-3xl text-lg leading-[1.6]", tone.card)}>
                {gift.more ? (
                  <details className="group">
                    <summary className={cn(face, "cursor-pointer [&::-webkit-details-marker]:hidden")}>
                      {icon}
                      <PlusToggle className={cn("absolute right-6 top-7 max-[700px]:right-5 max-[700px]:top-6", tone.plus)} />
                      {text}
                    </summary>
                    <p className="max-w-[36ch] px-7 pb-[30px] text-[17px] leading-[1.75] max-[700px]:max-w-[30ch] max-[700px]:px-[22px] max-[700px]:pb-[26px]">
                      <RichText text={gift.more} />
                    </p>
                  </details>
                ) : (
                  <div className={face}>
                    {icon}
                    {text}
                  </div>
                )}
              </li>
            );
          })}
        </ul>

        {hidden > 0 && (
          <button
            type="button"
            aria-expanded={all}
            aria-controls="pm-gifts"
            onClick={() => setAll((v) => !v)}
            className="mx-auto mt-9 flex min-h-11 cursor-pointer items-center gap-3.5 border-0 bg-transparent px-1.5 text-[17px] font-extrabold text-[var(--sp-ink)]"
          >
            <PlusToggle open={all} />
            <span>{all ? "Show less" : `Show ${hidden} more`}</span>
          </button>
        )}

        <p className="mx-auto mt-[clamp(48px,5vw,68px)] max-w-[42ch] text-center text-[clamp(18px,1.6vw,21px)] max-[700px]:max-w-[25ch]">
          We’ll be sharing some <b>exciting resources in the community before the masterclass</b>, and you don’t want to miss out!
        </p>
        <SpotlightCta
          href={whatsappUrl}
          foldColor="#FBE3D1"
          icon={<WhatsAppIcon className="size-[26px] flex-none" />}
          wrapperClassName="mt-[clamp(52px,6vw,72px)]"
        >
          Yes! Take Me to the WhatsApp Community
        </SpotlightCta>
      </div>
      <SlabEdge fill="#B8450F" flipped className={edge} />
    </section>
  );
}
