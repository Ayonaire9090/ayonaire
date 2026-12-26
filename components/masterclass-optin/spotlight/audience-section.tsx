"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { RichText } from "../shared/rich-text";
import { CtaButton, CtaRow } from "./cta-button";
import { HandCheckIcon } from "./icons";
import { PlusToggle } from "./plus-toggle";
import { h2, section, wrap } from "./styles";
import type { SpotlightOptinContent } from "./types";

export function AudienceSection({ audience }: { audience: SpotlightOptinContent["audience"] }) {
  const [showAll, setShowAll] = useState(false);
  const hiddenCount = audience.items.length - audience.visibleCount;

  return (
    <section id="who" className={cn(section, "bg-[var(--sp-ink)] pt-[clamp(50px,5vw,80px)] text-white")}>
      <div className={wrap}>
        <h2 className={cn(h2, "text-center text-white")}>
          <RichText text="This Free Masterclass[m] Is for You If You…" />
        </h2>

        {/* paper sheet with a strip of tape on top */}
        <div className="relative mx-auto mt-[clamp(44px,5vw,64px)] max-w-[980px] rounded-md bg-[#FFFDFB] p-[clamp(34px,5vw,68px)] text-[var(--sp-ink)] shadow-[0_0_90px_-10px_rgba(244,103,32,.5)] before:absolute before:left-1/2 before:top-[-16px] before:z-0 before:-ml-[65px] before:h-[34px] before:w-[130px] before:bg-[#F9B98F] before:[rotate:-2deg] before:content-[''] max-[700px]:px-6 max-[700px]:pb-[34px] max-[700px]:pt-12">
          <ul id="audience-list" className="grid grid-cols-2 gap-x-14 gap-y-9 max-[700px]:grid-cols-1 max-[700px]:gap-[30px]">
            {audience.items.map((item, i) => (
              <li
                key={item}
                className={cn("grid-cols-[34px_minmax(0,1fr)] gap-[18px] leading-[1.75]", i < audience.visibleCount || showAll ? "grid" : "hidden")}
              >
                <HandCheckIcon className="mt-0.5 w-[34px]" />
                <span className="text-pretty max-[700px]:max-w-[25ch]">
                  <RichText text={item} />
                </span>
              </li>
            ))}
          </ul>
          {hiddenCount > 0 && (
            <button
              type="button"
              aria-expanded={showAll}
              aria-controls="audience-list"
              onClick={() => setShowAll((v) => !v)}
              className="mx-auto mt-[42px] flex min-h-11 cursor-pointer items-center gap-3.5 border-0 bg-transparent px-1.5 text-[17px] font-extrabold text-[var(--sp-ink)]"
            >
              <PlusToggle open={showAll} />
              <span>{showAll ? "Show less" : `Show ${hiddenCount} more`}</span>
            </button>
          )}
        </div>

        <CtaRow>
          <CtaButton source="who-cta" foldColor="var(--sp-ink)">
            {audience.ctaLabel}
          </CtaButton>
        </CtaRow>
      </div>
    </section>
  );
}
