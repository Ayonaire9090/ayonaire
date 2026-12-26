"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useRegistration } from "../shared/registration-context";
import { LivePlayBadge } from "./icons";

type HeroCardProps = {
  title: string;
  ariaLabel: string;
  layout: "cards" | "diagram";
  children: ReactNode;
};

/** Dark tilted card under the hero: role title on the left, illustration on the right. Opens the form. */
export function HeroCard({ title, ariaLabel, layout, children }: HeroCardProps) {
  const { open } = useRegistration();
  const diagram = layout === "diagram";

  return (
    <button
      type="button"
      onClick={() => open("hero-card")}
      aria-label={ariaLabel}
      className={cn(
        "relative z-[2] mx-auto mt-[clamp(48px,5vw,68px)] grid w-full max-w-[1100px] cursor-pointer items-center overflow-hidden rounded-3xl border-0 text-left text-white shadow-[0_50px_80px_-40px_#000] transition-transform duration-[400ms] [transform:rotate(-1deg)] hover:[transform:none]",
        "bg-[#170B06] bg-[image:radial-gradient(60%_90%_at_78%_55%,#A8400F_0,transparent_75%)]",
        diagram
          ? "grid-cols-[minmax(0,.72fr)_minmax(0,1fr)] py-0 pl-[5%] max-[700px]:grid-cols-1 max-[700px]:pl-0 max-[700px]:pt-[34px] max-[700px]:text-center"
          : "grid-cols-[minmax(0,.74fr)_minmax(0,1fr)] gap-[4%] px-[5%] py-[clamp(30px,4vw,54px)] max-[700px]:grid-cols-1 max-[700px]:gap-[34px] max-[700px]:px-[18px] max-[700px]:pb-7 max-[700px]:pt-[34px]",
      )}
    >
      <span>
        <strong
          className={cn(
            "block whitespace-pre-line font-extrabold tracking-[-.03em] max-[700px]:text-center",
            diagram ? "text-[clamp(28px,4.4vw,58px)] max-[700px]:text-[min(10vw,56px)]" : "text-[clamp(34px,5vw,66px)] max-[700px]:text-[min(11vw,56px)]",
            "leading-[1.02] max-[700px]:leading-[1.02]",
          )}
        >
          {title}
        </strong>
        <small className="mt-[26px] flex items-center gap-3 text-[clamp(14px,1.4vw,18px)] font-bold leading-[1.35] text-[#FFE3CC] max-[700px]:mt-[18px] max-[700px]:justify-center">
          <LivePlayBadge className="size-10 flex-none" />
          Live &amp; hands-on masterclass
        </small>
      </span>
      {children}
    </button>
  );
}
