"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { RichText } from "@/components/masterclass-optin/shared/rich-text";
import { ChatBubbleIcon } from "@/components/masterclass-optin/shared/thank-you/icons";
import { SlabEdge } from "@/components/masterclass-optin/spotlight/icons";
import { PlusToggle } from "@/components/masterclass-optin/spotlight/plus-toggle";
import { edge, h2, hand } from "@/components/masterclass-optin/spotlight/styles";
import { SpotlightCta } from "@/components/masterclass-optin/spotlight/thank-you/cta";
import type { FdeGiftTone } from "../content";
import { giftIcons } from "./icons";

const VISIBLE = 6;

const tones: Record<FdeGiftTone, { card: string; icon: string }> = {
  white: { card: "bg-white", icon: "text-[var(--sp-rust)]" },
  orange: { card: "bg-[var(--sp-orange)] text-[#1C0D05]", icon: "text-[#1C0D05]" },
  dark: { card: "bg-[#2A1911] bg-[image:radial-gradient(at_100%_0,#7A3212,#2A1911_62%)] text-[#FBEDE3]", icon: "text-[#FFA468]" },
  peach: { card: "bg-[linear-gradient(135deg,#FFC394,#FFE9D8_75%)]", icon: "text-[var(--sp-rust)]" },
  rust: {
    card: "col-span-2 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-[30px] bg-[linear-gradient(110deg,#B8450F,#8A2F08)] text-white max-[700px]:col-span-1 max-[700px]:gap-5",
    icon: "size-[84px] m-0 text-[#FFD9BC]",
  },
};

export function FreebiesSection({ gifts, whatsappUrl }: { gifts: { tone: FdeGiftTone; text: string }[]; whatsappUrl: string }) {
  const [all, setAll] = useState(false);
  const hidden = gifts.length - VISIBLE;

  return (
    <section id="freebies" className="relative bg-[linear-gradient(var(--sp-cream),var(--sp-peach)_60%)] px-6 pb-[clamp(190px,20vw,280px)] pt-[clamp(64px,7vw,100px)]">
      <div className="mx-auto max-w-[1140px]">
        <div className="text-center">
          <p className={hand}>But wait…</p>
          <h2 className={h2}>
            <RichText text="Don’t Miss Out on[m] the Freebies[d] & Bonuses[m] We’ve Prepared for You!" />
          </h2>
          <p className="mx-auto mt-6 max-w-[44ch] text-[clamp(18px,1.5vw,20px)] max-[700px]:max-w-[25ch]">
            Join our <b>official WhatsApp community</b> so you don’t miss out on:
          </p>
        </div>

        <ul
          id="fde-gifts"
          className="mt-[clamp(48px,5vw,68px)] grid list-none grid-cols-3 gap-[22px] p-0 max-[960px]:grid-cols-2 max-[700px]:grid-cols-1 max-[700px]:gap-4"
        >
          {gifts.map((gift, i) => {
            if (i >= VISIBLE && !all) return null;
            const tone = tones[gift.tone];
            const Icon = giftIcons[i];
            const wide = gift.tone === "rust";
            return (
              <li
                key={gift.text}
                className={cn(
                  "rounded-3xl px-7 pb-[34px] pt-[30px]",
                  "max-[700px]:grid max-[700px]:grid-cols-[46px_minmax(0,1fr)] max-[700px]:items-start max-[700px]:gap-5 max-[700px]:px-[22px] max-[700px]:py-[26px]",
                  tone.card,
                )}
              >
                <Icon
                  className={cn(
                    "mb-6 block size-[58px] max-[700px]:mb-0 max-[700px]:mt-1 max-[700px]:size-[46px]",
                    wide && "mb-0",
                    tone.icon,
                    wide && "max-[700px]:size-[46px]",
                  )}
                />
                <p
                  className={cn(
                    "max-w-[30ch] leading-[1.7] max-[700px]:max-w-[25ch]",
                    wide && "text-[clamp(20px,1.9vw,25px)] leading-[1.5] max-[700px]:text-[19px]",
                  )}
                >
                  <RichText text={gift.text} />
                </p>
              </li>
            );
          })}
        </ul>

        {hidden > 0 && (
          <button
            type="button"
            aria-expanded={all}
            aria-controls="fde-gifts"
            onClick={() => setAll((v) => !v)}
            className="mx-auto mt-[38px] flex min-h-11 cursor-pointer items-center gap-3.5 border-0 bg-transparent text-[17px] font-extrabold text-[var(--sp-ink)]"
          >
            <PlusToggle open={all} />
            <span>{all ? "Show less" : `Show ${hidden} more`}</span>
          </button>
        )}

        <p className="mx-auto mt-[clamp(52px,6vw,72px)] max-w-[40ch] text-center text-[clamp(18px,1.6vw,21px)] max-[700px]:max-w-[25ch]">
          We’ll be sharing some <b>exciting resources in the community before the masterclass</b>, and you don’t want to miss out!
        </p>
        <SpotlightCta
          href={whatsappUrl}
          foldColor="#FBE3D1"
          icon={<ChatBubbleIcon className="size-[26px] flex-none" />}
          wrapperClassName="mt-9"
        >
          <b>Yes! Take Me to the WhatsApp Community</b>
        </SpotlightCta>
      </div>
      <SlabEdge fill="#B8450F" flipped className={edge} />
    </section>
  );
}
