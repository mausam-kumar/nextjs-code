import Link from "next/link";

const events = [
  { id: 1, title: "React Meetup" },
  { id: 2, title: "Next.js Workshop" },
  { id: 3, title: "TypeScript Night" },
];

export default function EventsPage() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">Events</h1>
      <ul className="mt-4">
        {events.map((event) => (
          <li key={event.id}>{event.title}</li>
        ))}
      </ul>
      <Link className="underline" href="/">
        Back home
      </Link>
    </main>
  );
}
