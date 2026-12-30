// Artwork shared by the spotlight opt-in layout (AI PM, AI FDE). Paths copied from the approved designs.
import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export function LivePlayBadge(props: IconProps) {
  return (
    <svg {...props} viewBox="0 0 40 40" aria-hidden><circle cx="20" cy="20" r="20" fill="#F46720"/><path d="M16 12.500l12 7.500-12 7.500z" fill="#fff"/></svg>
  );
}

export function HandCheckIcon(props: IconProps) {
  return (
    <svg {...props} viewBox="0 0 40 34" aria-hidden><path d="M4 19c4 3 7 7 9 11C18 19 25 10 36 3" fill="none" stroke="#F46720" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/></svg>
  );
}

export function HostPlaceholderArt(props: IconProps) {
  return (
    <svg {...props} viewBox="0 0 400 420" aria-hidden><path d="M20 420c4-110 60-160 180-160s176 50 180 160z" fill="#7A3212"/><path d="M160 210h80v60c-10 30-70 30-80 0z" fill="#8F4019"/><ellipse cx="200" cy="140" rx="78" ry="96" fill="#A04A1F"/></svg>
  );
}

/** Slab-shaped edge at the bottom of a band. `fill` should match the next section's background. */
export function SlabEdge({ fill, flipped = false, ...props }: IconProps & { fill: string; flipped?: boolean }) {
  return (
    <svg {...props} viewBox="0 236 532 214" preserveAspectRatio="none" aria-hidden>
      <g transform={flipped ? "translate(532 0) scale(-1 1)" : undefined}>
        <path d="M532,396L527,384L451,253L441,245L427,243L18,376L6,384L1,394L0,403L5,416L11,422L21,426L512,426L520,423L526,418L532,406Z" fill={fill} />
      </g>
      <rect y="400" width="532" height="50" fill={fill} />
    </svg>
  );
}
