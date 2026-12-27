import type { EventItem } from "@/lib/events";

export function EventCard({ event }: { event: EventItem }) {
  return (
    <article>
      <h2>{event.title}</h2>
      <p>{event.city}, {event.date}</p>
      <p>{event.seatsLeft} seats left</p>
    </article>
  );
}
