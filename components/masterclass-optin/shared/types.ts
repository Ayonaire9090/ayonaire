/** Event details shown on the page and in the pop-up's confirmation. Leave date/time empty until confirmed. */
export type MasterclassEvent = {
  date?: string; // e.g. "Sunday, 20th December 2026"
  time?: string; // e.g. "7 PM WAT"
  venue: string; // e.g. "Live on YouTube"
  admission: string; // e.g. "100% Free"
};

/** The thumbnail on the pop-up: either a real image or a text title on the brand gradient. */
export type DialogThumbnail = { imageSrc: string; title?: never } | { title: string; imageSrc?: never };

export const TBA = "To be announced";
