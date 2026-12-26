import { cn } from "@/lib/utils";
import { hand, highlight, reveal } from "./styles";
import { AyonaireLogo, SlantEdge } from "./icons";
import { MasterclassThumbnail } from "./masterclass-thumbnail";

export function HeroSection() {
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
        How to Become the Kind of AI/ML Engineer{" "}
        <span className={cn(highlight, "bg-[rgba(244,103,32,.55)] text-white")}>
          Companies Actually Want to Hire in 2027…
        </span>
      </h1>

      <p className="mx-auto mt-7 max-w-[820px] font-[family-name:var(--font-rope)] text-[clamp(18px,1.7vw,21.8px)] font-medium italic leading-[1.6] text-[#F3DCCB] [&_strong]:font-extrabold [&_strong]:text-white">
        I’ll show you exactly <strong>what companies are looking for</strong>, the skills you need to master,{" "}
        <strong>the projects that can get you noticed by employers</strong> and how to position yourself for{" "}
        <strong>high-paying AI Engineering jobs</strong>… even if you’re starting from scratch.
      </p>

      <div data-reveal className={cn(reveal, "relative z-[3]")}>
        <MasterclassThumbnail
          source="thumbnail"
          className="mb-[calc(-1*clamp(150px,21vw,290px))] mt-[clamp(48px,5vw,64px)]"
        />
      </div>

      <SlantEdge
        preserveAspectRatio="none"
        className="absolute inset-x-0 -bottom-px z-[1] block h-[clamp(80px,11vw,170px)] w-full"
      />
    </header>
  );
}
