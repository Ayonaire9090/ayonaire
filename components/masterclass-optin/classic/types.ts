import type { DialogThumbnail, MasterclassEvent } from "../shared/types";

/**
 * Everything that changes between "classic" opt-in pages (AI/ML Engineering, Data Analytics).
 * Copy supports the RichText markup: **bold**, ==highlight==, __underline__, [d] / [m] line breaks.
 */
export type ClassicOptinContent = {
  /** Analytics label for sign-ups, e.g. "AI/ML Engineering Masterclass". */
  formName: string;
  event: MasterclassEvent;
  hero: {
    headline: string;
    sub: string;
    /** Masterclass thumbnail in /public. Leave out to show a placeholder. */
    thumbnailSrc?: string;
  };
  why: {
    /** Show the "Reserve my free spot" button straight under the hero thumbnail. */
    showRegisterCta: boolean;
    headline: string;
    lead: string;
    body: string;
  };
  learn: {
    kicker: string;
    lessons: { title: string; body: string }[];
    lessonValue: string;
    totalValue: string;
    ctaLabel: string;
  };
  audience: { items: string[]; ctaLabel: string };
  gift: { body: string; note: string; ctaLabel: string };
  details: { intro: string; closing: string; ctaLabel: string };
  host: {
    /** Small handwritten line above "Meet Me". */
    kicker?: string;
    name: string;
    role: string;
    experience: string;
    /** Instructor photo in /public. Leave out to show a placeholder. */
    photo?: { src: string; alt: string; width: number; height: number };
    paragraphs: string[];
  };
  dialogThumbnail: DialogThumbnail;
};
