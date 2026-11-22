"use client";

import { Box, Stack } from "@chakra-ui/react";
import { Language } from "../utils";
import CalendarEventMinimal from "./CalendarEventMinimal";
import type { CalendarEventWithStatus } from "../lib/event-time";
import { getUpcomingEvents } from "../lib/event-time";
import { useHydrated } from "../hooks/useHydrated";

interface CalendarEventData {
  documentId: string;
  start_date: string;
  end_date: string | null;
  title: { fi: string; en: string };
  location: { fi: string; en: string } | null;
  description: { fi: string; en: string } | null;
  organizer_name: string | null;
  price: string | null;
  event_link: string;
  hide_location: boolean;
  location_coordinates: { lat: number; lng: number } | null;
  hidden: boolean;
}

type CalendarEventProps = CalendarEventWithStatus<CalendarEventData>;

interface CalendarEventsStaticProps {
  language: Language;
  events: CalendarEventData[];
  /**
   * Events filtered at build time. The static export renders this list, so the
   * first client render matches the server HTML. After hydration the list is
   * recomputed with the visitor's clock, which drops events that ended since
   * the build.
   */
  initialEvents: CalendarEventProps[];
  showAll?: boolean;
  maxEvents?: number;
}

export default function CalendarEventsStatic({
  language,
  events,
  initialEvents,
  showAll = false,
  maxEvents = 5,
}: CalendarEventsStaticProps) {
  // `useHydrated` is false while hydrating, so the first client render reuses
  // the build-time list and matches the server HTML.
  const hydrated = useHydrated();
  const upcoming = hydrated ? getUpcomingEvents(events) : initialEvents;

  const filtered = showAll ? upcoming : upcoming.slice(0, maxEvents);

  if (filtered.length === 0) {
    return (
      <div style={{ color: "#64748b", fontStyle: "italic", margin: "1rem 0" }}>
        {language === "fi"
          ? "Ei tulevia tapahtumia tällä hetkellä."
          : "No upcoming events at the moment."}
      </div>
    );
  }

  return (
    <Box my={6}>
      <Stack
        gap={2}
        w={{ base: "100%", md: "21rem" }}
        ml={{ base: 0, md: "auto" }}
      >
        {filtered.map((evt) => (
          <CalendarEventMinimal
            key={evt.documentId}
            language={language}
            title={evt.title}
            description={evt.description}
            organizer_name={evt.organizer_name}
            price={evt.price}
            hide_location={evt.hide_location}
            location={evt.location}
            latitude={evt.location_coordinates?.lat || null}
            longitude={evt.location_coordinates?.lng || null}
            start_date={evt.start_date}
            end_date={evt.end_date}
            event_link={evt.event_link}
            status={evt.status}
          />
        ))}
      </Stack>
    </Box>
  );
}
