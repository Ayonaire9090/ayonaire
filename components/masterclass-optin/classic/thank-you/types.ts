import type { ThankYouEvent } from "../../shared/thank-you/types";

/**
 * Copy for a classic masterclass thank-you page (AI/ML Engineering, Data Analytics).
 * Text fields accept the RichText markup: **bold**, ==highlight==, [d] / [m] line breaks.
 */
export type ClassicThankYouContent = {
  /** WhatsApp community invite link. Empty shows a "preview only" notice on every button. */
  whatsappUrl: string;
  /** "Congratulations! You’ve successfully registered for our …" line in the hero. */
  heroNote: string;
  /** Freebies list; the first four show, the rest sit behind "See N more". */
  gifts: string[];
  /** Paragraph under "Save the Date!". */
  dateLead: string;
  event: ThankYouEvent;
};
