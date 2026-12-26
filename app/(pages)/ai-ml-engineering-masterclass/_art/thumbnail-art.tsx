import { cn } from "@/lib/utils";
import { PlayIcon } from "@/components/masterclass-optin/shared/icons";

const steps = ["Data", "Model", "Agent", "Production"];
const STEP_HEIGHTS = ["20%", "35%", "60%", "88%"];
const STEP_COLORS = ["#5A2710", "#8A3A14", "#BF4E17", "#FF8A3D"];

/**
 * Masterclass thumbnail drawn in code: "From research to production" with four rising steps.
 * Sized in cqw, so it scales with the card. Replace with a real image via content.hero.thumbnailSrc.
 */
export function ThumbnailArt() {
  return (
    <span className="absolute inset-0 bg-[#3A1A0C]">
      <span className="absolute left-[5cqw] top-[4.5cqw] z-[1] text-left font-[family-name:var(--font-melodrama)] text-[8.2cqw] font-medium leading-[1.02] tracking-[-.01em] text-white">
        From
        <br />
        research to
        <br />
        production
      </span>

      {/* Each step is taller than the last; the slanted top echoes the logo slabs. */}
      {steps.map((step, i) => {
        const isLast = i === steps.length - 1;
        return (
          <span
            key={step}
            style={{ left: `${i * 25}%`, height: STEP_HEIGHTS[i], backgroundColor: STEP_COLORS[i] }}
            className="absolute bottom-0 w-[25.1%] [clip-path:polygon(0_4cqw,100%_0,100%_100%,0_100%)]"
          >
            <span
              className={cn(
                "absolute bottom-[2.6cqw] left-[2.4cqw] text-[max(11px,2.3cqw)] font-bold leading-none text-white",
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
  );
}
