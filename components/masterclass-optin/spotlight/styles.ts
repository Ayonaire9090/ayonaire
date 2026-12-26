// Shared Tailwind class strings for the spotlight opt-in layout.
// Colours come from CSS variables set once in <SpotlightOptinPage> (var(--sp-*)).
// "Mobile" in this layout means ≤700px, matching the [m] / [d] line breaks in RichText.

/** Section heading (H2). Lines are set with [d] / [m] breaks, so it never wraps on its own. */
export const h2 =
  "whitespace-nowrap font-[family-name:var(--font-melodrama)] font-medium text-[clamp(33px,4.1vw,54px)] leading-[1.2] text-[var(--sp-heading)] max-[700px]:text-[min(6.7vw,40px)] max-[700px]:leading-[1.28]";

/** Handwritten kicker above headings. */
export const hand =
  "mb-[22px] font-[family-name:var(--font-salt)] text-[17px] leading-[1.6] text-[var(--sp-rust)] max-[700px]:text-[15px]";

/** Standard section spacing. */
export const section = "relative px-6 py-[clamp(92px,10vw,140px)]";

export const wrap = "mx-auto max-w-[1140px]";

/** Slab edge at the bottom of a band. */
export const edge = "absolute inset-x-0 -bottom-px block h-[clamp(70px,11vw,170px)] w-full";

/** Body copy used in the narrative sections. */
export const bodyLarge = "text-[clamp(18px,1.6vw,21px)] leading-[1.85]";

/** Display-font statement lines ("Why?", "So, was the AI investment worth it?"). */
export const statement = "font-[family-name:var(--font-melodrama)] font-medium leading-[1.2]";
