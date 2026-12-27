/** Settings every masterclass thank-you page needs. */
export type ThankYouEvent = {
  /** Start time with the WAT offset, e.g. "2027-01-17T19:00:00+01:00". Leave empty while the date is not set. */
  startsAt?: string;
  /** Length of the Google Calendar entry, in hours. */
  hours: number;
  /** Title of the Google Calendar entry. */
  calendarTitle: string;
  /** Details line of the Google Calendar entry. */
  calendarDetails: string;
};

