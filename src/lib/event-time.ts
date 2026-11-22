import { parseISO } from "date-fns";

/**
 * All event times are displayed in the event's local timezone, independent of
 * the server build machine and the visitor's clock. `Intl.DateTimeFormat` with
 * an explicit `timeZone` produces the same string on the build server and in
 * the browser, which keeps server-rendered text and the first client render
 * identical (no React hydration mismatch).
 */
export const EVENT_TIME_ZONE = "Europe/Helsinki";

export type EventStatus = "active" | "past" | "upcoming";

export type CalendarEventTiming = {
  start_date: string;
  end_date: string | null;
};

export type CalendarEventWithStatus<T extends CalendarEventTiming> = T & {
  status: EventStatus;
};

const dateTimeFormatter = new Intl.DateTimeFormat("fi-FI", {
  timeZone: EVENT_TIME_ZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

export function formatEventDateTime(iso: string): string {
  if (!iso) return "";
  const date = parseISO(iso);
  if (Number.isNaN(date.getTime())) return "";

  const parts = dateTimeFormatter.formatToParts(date);
  const value = (type: string) =>
    parts.find((part) => part.type === type)?.value ?? "";

  return `${value("day")}.${value("month")}.${value("year")} ${value("hour")}:${value("minute")}`;
}

export function getEventStatus(
  event: CalendarEventTiming,
  now: Date = new Date(),
): EventStatus {
  const start = parseISO(event.start_date);
  const end = event.end_date ? parseISO(event.end_date) : start;

  if (now >= start && now <= end) return "active";
  return now < start ? "upcoming" : "past";
}

export function getUpcomingEvents<T extends CalendarEventTiming>(
  events: readonly T[],
  now: Date = new Date(),
): CalendarEventWithStatus<T>[] {
  return events
    .filter((event) => {
      const end = event.end_date
        ? parseISO(event.end_date)
        : parseISO(event.start_date);
      return end >= now;
    })
    .map((event) => ({ ...event, status: getEventStatus(event, now) }));
}
