import { LOCATIONS } from "./cafeInfo";

export interface CafeEvent {
  id: string;
  title: string;
  description: string;
  daysFromNow: number;
  time: string;
  locationId: string;
  capacity: number;
  spotsLeft: number;
  price: number;
}

export const EVENTS: CafeEvent[] = [
  {
    id: "latte-art",
    title: "Latte Art Workshop",
    description:
      "Learn hearts, rosettas, and tulips from our head barista. All skill levels, milk and beans included.",
    daysFromNow: 4,
    time: "11:00",
    locationId: LOCATIONS[0].id,
    capacity: 12,
    spotsLeft: 4,
    price: 25,
  },
  {
    id: "cupping",
    title: "Sunday Cupping Session",
    description:
      "Taste this week's single-origin lots side by side and learn how we score them for the menu.",
    daysFromNow: 9,
    time: "10:00",
    locationId: LOCATIONS[1].id,
    capacity: 10,
    spotsLeft: 6,
    price: 0,
  },
  {
    id: "jazz-night",
    title: "Live Jazz Evening",
    description:
      "Local trio plays acoustic sets on the hilltop terrace. Extended hours, natural wine by the glass.",
    daysFromNow: 13,
    time: "19:00",
    locationId: LOCATIONS[2].id,
    capacity: 40,
    spotsLeft: 17,
    price: 0,
  },
  {
    id: "roasting-101",
    title: "Home Roasting 101",
    description:
      "A hands-on intro to roasting green beans at home, with take-home samples from three origins.",
    daysFromNow: 20,
    time: "14:00",
    locationId: LOCATIONS[0].id,
    capacity: 8,
    spotsLeft: 3,
    price: 35,
  },
];

export function eventDate(daysFromNow: number): Date {
  const d = new Date();
  d.setDate(d.getDate() + daysFromNow);
  return d;
}

export function formatEventDate(daysFromNow: number): string {
  return eventDate(daysFromNow).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}
