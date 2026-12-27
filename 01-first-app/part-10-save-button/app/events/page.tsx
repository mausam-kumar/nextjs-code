import { events } from "@/lib/events";
import { EventCard } from "@/components/event-card";

export default function EventsPage() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">Events</h1>
      <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {events.map((event) => (
          <li key={event.slug}>
            <EventCard event={event} />
          </li>
        ))}
      </ul>
    </main>
  );
}
