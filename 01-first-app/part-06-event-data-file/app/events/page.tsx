import { events } from "@/lib/events";

export default function EventsPage() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">Events</h1>
      <ul className="mt-4">
        {events.map((event) => (
          <li key={event.slug}>{event.title}</li>
        ))}
      </ul>
    </main>
  );
}
