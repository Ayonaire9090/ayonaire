import type { DialogThumbnail, MasterclassEvent } from "../shared/types";

export type LessonTone = "white" | "dark" | "peach" | "orange";

/**
 * Everything that changes between "spotlight" opt-in pages (AI Product Management, AI FDE).
 * Copy supports the RichText markup: **bold**, ==highlight==, __underline__,
 * [d] (desktop-only line break) and [m] (mobile-only line break) for headings with fixed line counts.
 */
export type SpotlightOptinContent = {
  /** Analytics label for sign-ups, e.g. "AI Product Management Masterclass". */
  formName: string;
  event: MasterclassEvent;
  hero: {
    headline: string;
    sub: string;
    /** Title on the dark hero card, "\n" for line breaks. */
    cardTitle: string;
    cardAriaLabel: string;
  };
  learn: {
    lessons: { title: string; body: string; tone: LessonTone }[];
    ctaLabel: string;
  };
  audience: {
    items: string[];
    /** How many items show before "Show more". */
    visibleCount: number;
    ctaLabel: string;
  };
  register: {
    intro: string[];
    formTitle: string;
    closing: string;
  };
  host: {
    /** Leave empty until confirmed: a [placeholder] is shown instead. */
    name?: string;
    title?: string;
    years?: string;
    photo?: { src: string; alt: string };
    intro: string[];
    moreLabel: string;
    more: string[];
  };
  dialogThumbnail: DialogThumbnail;
};
