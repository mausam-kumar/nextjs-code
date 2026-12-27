import type { EventItem } from "@/lib/events";
import { SaveButton } from "@/components/save-button";

export function EventCard({ event }: { event: EventItem }) {
  return (
    <article className="rounded-xl border p-4">
      <h2 className="font-semibold">{event.title}</h2>
      <p>{event.city}, {event.date}</p>
      <p>{event.seatsLeft} seats left</p>
      <SaveButton />
    </article>
  );
}
