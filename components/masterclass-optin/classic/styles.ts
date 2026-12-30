// Shared Tailwind class strings for the classic opt-in layout.
// Colours come from CSS variables set once in <ClassicOptinPage> (var(--mc-*)).

/** Fades and lifts an element in when it scrolls into view (driven by <RevealOnScroll />). */
export const reveal =
  "opacity-0 translate-y-[22px] transition-[opacity,translate] duration-[800ms] ease-out data-[shown=true]:opacity-100 data-[shown=true]:translate-y-0 motion-reduce:opacity-100 motion-reduce:translate-y-0 motion-reduce:transition-none";

/** Section heading (H2): same size, weight and colour on every section. */
export const h2 =
  "font-[family-name:var(--font-melodrama)] font-medium text-[clamp(33px,3.6vw,45.6px)] leading-[1.3] text-[var(--mc-heading)] text-center text-balance mx-auto";

/** Handwritten kicker line above headings. */
export const hand =
  "font-[family-name:var(--font-salt)] text-[17px] leading-[1.5] tracking-[.6px] lowercase text-[var(--mc-orange-dark)] text-center";

/** Max-width content wrapper. */
export const wrap = "mx-auto max-w-[1140px] px-6 max-[400px]:px-[18px]";

/** Faint logo slabs used as background decoration. */
export const slabs =
  "pointer-events-none absolute -z-10 h-auto w-[clamp(300px,40vw,640px)] max-[700px]:w-[300px] [&_path]:fill-[var(--mc-orange)] [&_path]:opacity-[.07]";

/** Edge shape at the bottom of a band (slant or zigzag). */
export const edge = "absolute inset-x-0 -bottom-px block h-[clamp(80px,11vw,170px)] w-full";
