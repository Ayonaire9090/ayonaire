import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { AyonaireLogo, SlantEdge } from "../shared/icons";
import { RichText } from "../shared/rich-text";
import { MasterclassThumbnail } from "./masterclass-thumbnail";
import { edge, hand, reveal } from "./styles";
import type { ClassicOptinContent } from "./types";

export function HeroSection({ hero, thumbnailArt }: { hero: ClassicOptinContent["hero"]; thumbnailArt?: ReactNode }) {
  return (
    <header
      id="top"
      className="relative isolate z-[2] overflow-x-clip bg-[radial-gradient(at_0%_0%,#C4501B_0%,#24170F_40%)] px-6 pt-4 text-center text-white max-[400px]:px-[18px]"
    >
      <div className="flex justify-center">
        <a href="#top" aria-label="Ayonaire Academy">
          <AyonaireLogo className="block h-[clamp(38px,4.4vw,52px)] w-auto" />
        </a>
      </div>

      <p className={cn(hand, "mx-auto mb-10 mt-[clamp(70px,8vw,96px)] min-h-[1.5em] text-[#FF8A3D]")}>
        free live &amp; hands-on masterclass…
      </p>

      <h1 className="mx-auto max-w-[1024px] text-balance font-[family-name:var(--font-melodrama)] text-[clamp(36px,4.56vw,58.4px)] font-medium leading-[1.35]">
        <RichText text={hero.headline} highlightClassName="bg-[rgba(244,103,32,.55)] text-white" />
      </h1>

      <p className="mx-auto mt-7 max-w-[820px] text-[clamp(18px,1.7vw,21.8px)] font-medium italic leading-[1.6] text-[#F3DCCB]">
        <RichText text={hero.sub} strongClassName="text-white" />
      </p>

      <div data-reveal className={cn(reveal, "relative z-[3]")}>
        <MasterclassThumbnail
          source="thumbnail"
          src={hero.thumbnailSrc}
          art={thumbnailArt}
          className="mb-[calc(-1*clamp(150px,21vw,290px))] mt-[clamp(48px,5vw,64px)]"
        />
      </div>

      <SlantEdge preserveAspectRatio="none" className={cn(edge, "z-[1]")} />
    </header>
  );
}
