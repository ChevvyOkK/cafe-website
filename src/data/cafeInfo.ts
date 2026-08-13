export const CAFE = {
  name: "Brew & Co",
  tagline: "Specialty coffee, European soul",
  address: {
    street: "42 Rue de la Paix",
    city: "75002 Paris, France",
    lat: 48.8698,
    lng: 2.3314,
  },
  phone: "+33 1 42 68 00 00",
  email: "hello@brewandco.cafe",
  established: 2019,
};

export interface Location {
  id: string;
  name: string;
  street: string;
  city: string;
  lat: number;
  lng: number;
  phone: string;
  hours: { label: string; hours: string }[];
  seats: number;
  perks: string[];
}

export const LOCATIONS: Location[] = [
  {
    id: "opera",
    name: "Brew & Co — Opéra",
    street: "42 Rue de la Paix",
    city: "75002 Paris, France",
    lat: 48.8698,
    lng: 2.3314,
    phone: "+33 1 42 68 00 00",
    hours: [
      { label: "Mon–Fri", hours: "07:00 – 19:00" },
      { label: "Saturday", hours: "08:00 – 20:00" },
      { label: "Sunday", hours: "09:00 – 18:00" },
    ],
    seats: 42,
    perks: ["Slow bar counter", "Roastery view", "Outdoor terrace"],
  },
  {
    id: "marais",
    name: "Brew & Co — Le Marais",
    street: "17 Rue des Rosiers",
    city: "75004 Paris, France",
    lat: 48.8571,
    lng: 2.3603,
    phone: "+33 1 48 87 12 45",
    hours: [
      { label: "Mon–Fri", hours: "07:30 – 19:30" },
      { label: "Saturday", hours: "08:00 – 21:00" },
      { label: "Sunday", hours: "09:00 – 19:00" },
    ],
    seats: 28,
    perks: ["Laptop-friendly upstairs", "Workshop kitchen", "Dog-friendly patio"],
  },
  {
    id: "montmartre",
    name: "Brew & Co — Montmartre",
    street: "8 Rue Lepic",
    city: "75018 Paris, France",
    lat: 48.8858,
    lng: 2.3327,
    phone: "+33 1 42 55 06 30",
    hours: [
      { label: "Mon–Fri", hours: "08:00 – 18:00" },
      { label: "Saturday", hours: "08:00 – 19:00" },
      { label: "Sunday", hours: "09:00 – 17:00" },
    ],
    seats: 20,
    perks: ["Hilltop view seating", "Vinyl listening bar", "Weekend live jazz"],
  },
];

export type DayKey =
  | "monday"
  | "tuesday"
  | "wednesday"
  | "thursday"
  | "friday"
  | "saturday"
  | "sunday";

export interface DayHours {
  open: number;
  close: number;
  label: string;
}

export const OPENING_HOURS: Record<DayKey, DayHours> = {
  monday: { open: 7 * 60, close: 19 * 60, label: "Monday – Friday" },
  tuesday: { open: 7 * 60, close: 19 * 60, label: "Monday – Friday" },
  wednesday: { open: 7 * 60, close: 19 * 60, label: "Monday – Friday" },
  thursday: { open: 7 * 60, close: 19 * 60, label: "Monday – Friday" },
  friday: { open: 7 * 60, close: 19 * 60, label: "Monday – Friday" },
  saturday: { open: 8 * 60, close: 20 * 60, label: "Saturday" },
  sunday: { open: 9 * 60, close: 18 * 60, label: "Sunday" },
};

export const HOURS_DISPLAY = [
  { label: "Mon–Fri", hours: "07:00 – 19:00" },
  { label: "Saturday", hours: "08:00 – 20:00" },
  { label: "Sunday", hours: "09:00 – 18:00" },
];

const DAY_ORDER: DayKey[] = [
  "sunday",
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
];

export function getCurrentDayKey(date = new Date()): DayKey {
  return DAY_ORDER[date.getDay()];
}

export function formatMinutes(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}`;
}

export interface OpenStatus {
  isOpen: boolean;
  message: string;
}

export function getOpenStatus(now = new Date()): OpenStatus {
  const day = getCurrentDayKey(now);
  const schedule = OPENING_HOURS[day];
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  const isOpen =
    currentMinutes >= schedule.open && currentMinutes < schedule.close;

  if (isOpen) {
    return { isOpen: true, message: "Open Now — drop by!" };
  }

  for (let offset = 0; offset < 7; offset++) {
    const checkDate = new Date(now);
    checkDate.setDate(checkDate.getDate() + offset);
    const checkDay = getCurrentDayKey(checkDate);
    const checkSchedule = OPENING_HOURS[checkDay];
    const openAt = checkSchedule.open;

    if (offset === 0 && currentMinutes < openAt) {
      return {
        isOpen: false,
        message: `Closed — We open today at ${formatMinutes(openAt)}`,
      };
    }

    if (offset > 0) {
      const dayLabel =
        offset === 1 ? "tomorrow" : checkSchedule.label.toLowerCase();
      return {
        isOpen: false,
        message: `Closed — We open ${dayLabel} at ${formatMinutes(openAt)}`,
      };
    }
  }

  return { isOpen: false, message: "Closed — See hours below" };
}
