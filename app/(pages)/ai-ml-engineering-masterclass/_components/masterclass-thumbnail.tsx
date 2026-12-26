"use client";

import { cn } from "@/lib/utils";
import { thumbnailSteps } from "./content";
import { PlayIcon } from "./icons";
import { useRegistration } from "./registration-context";

const STEP_HEIGHTS = ["20%", "35%", "60%", "88%"];
const STEP_COLORS = ["#5A2710", "#8A3A14", "#BF4E17", "#FF8A3D"];

type MasterclassThumbnailProps = {
  source: string;
  className?: string;
};

/**
 * Tilted 16:9 masterclass thumbnail. The whole card is a button that opens the form.
 * The artwork is drawn in code and sized in cqw, so it scales with the card.
 */
export function MasterclassThumbnail({ source, className }: MasterclassThumbnailProps) {
  const { open } = useRegistration();

  return (
    <button
      type="button"
      onClick={() => open(source)}
      aria-label="Open the registration form for the free masterclass"
      className={cn("group relative z-[3] mx-auto block w-full max-w-[1100px] cursor-pointer border-0 bg-transparent p-0 [perspective:1600px]", className)}
    >
      <span
        aria-hidden
        className="relative block aspect-video overflow-hidden rounded-3xl bg-[#3A1A0C] shadow-[0_50px_90px_-40px_rgba(0,0,0,.75)] transition-[transform,box-shadow] duration-500 [container-type:inline-size] [transform:rotateX(4deg)_rotateZ(-1.2deg)] group-hover:[transform:rotateX(2deg)_rotateZ(-.6deg)_scale(1.015)] group-focus-visible:[transform:rotateX(2deg)_rotateZ(-.6deg)_scale(1.015)] max-[600px]:rounded-2xl"
      >
        <span className="absolute left-[5cqw] top-[4.5cqw] z-[1] text-left font-[family-name:var(--font-melodrama)] text-[8.2cqw] font-medium leading-[1.02] tracking-[-.01em] text-white">
          From
          <br />
          research to
          <br />
          production
        </span>

        {/* Each step is taller than the last; the slanted top echoes the logo slabs. */}
        {thumbnailSteps.map((step, i) => {
          const isLast = i === thumbnailSteps.length - 1;
          return (
            <span
              key={step}
              style={{ left: `${i * 25}%`, height: STEP_HEIGHTS[i], backgroundColor: STEP_COLORS[i] }}
              className="absolute bottom-0 w-[25.1%] [clip-path:polygon(0_4cqw,100%_0,100%_100%,0_100%)]"
            >
              <span
                className={cn(
                  "absolute bottom-[2.6cqw] left-[2.4cqw] font-[family-name:var(--font-rope)] text-[max(11px,2.3cqw)] font-bold leading-none text-white",
                  isLast && "text-[#2A1208]",
                )}
              >
                {step}
              </span>
              {isLast && (
                <span className="absolute left-1/2 top-[10cqw] grid size-[max(44px,12cqw)] -translate-x-1/2 place-items-center rounded-full bg-[#2A1208] transition-transform duration-300 group-hover:scale-110">
                  <PlayIcon className="ml-[6%] w-[40%]" />
                </span>
              )}
            </span>
          );
        })}
      </span>
    </button>
  );
}
