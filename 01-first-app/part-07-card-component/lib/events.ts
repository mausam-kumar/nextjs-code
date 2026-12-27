export type EventItem = {
  slug: string;
  title: string;
  city: string;
  date: string;
  seatsLeft: number;
};

export const events: EventItem[] = [
  {
    slug: "react-meetup",
    title: "React Meetup",
    city: "Bengaluru",
    date: "Sun 14 Feb",
    seatsLeft: 42,
  },
  {
    slug: "nextjs-workshop",
    title: "Next.js Workshop",
    city: "Pune",
    date: "Sun 28 Feb",
    seatsLeft: 18,
  },
  {
    slug: "typescript-night",
    title: "TypeScript Night",
    city: "Delhi",
    date: "Fri 12 Mar",
    seatsLeft: 30,
  },
];
