/** Helpers for the masterclass start time (stored as an ISO string with the WAT offset, e.g. "2027-01-17T19:00:00+01:00"). */

export function parseStart(startsAt?: string): Date | null {
  if (!startsAt) return null;
  const d = new Date(startsAt);
  return Number.isNaN(+d) ? null : d;
}

/** "Sunday, 17th January 2027" in Lagos time. */
export function formatLongDate(d: Date) {
  const f = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Lagos", ...o }).format(d);
  const day = Number(f({ day: "numeric" }));
  const ord = day % 10 === 1 && day !== 11 ? "st" : day % 10 === 2 && day !== 12 ? "nd" : day % 10 === 3 && day !== 13 ? "rd" : "th";
  return `${f({ weekday: "long" })}, ${day}${ord} ${f({ month: "long", year: "numeric" })}`;
}

/** Google Calendar "add event" link. */
export function googleCalendarUrl(title: string, start: Date, hours: number, details: string) {
  const z = (d: Date) => d.toISOString().replace(/[-:]|\.\d+/g, "");
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: title,
    dates: `${z(start)}/${z(new Date(+start + hours * 36e5))}`,
    details,
  });
  return `https://calendar.google.com/calendar/render?${params}`;
}
