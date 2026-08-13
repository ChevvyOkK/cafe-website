export const KEYS = {
  users: "brew_users",
  session: "brew_session",
  cart: "brew_cart",
  orders: "brew_orders",
  reservations: "brew_reservations",
  notifications: "brew_notifications",
  reviews: "brew_reviews",
  wishlist: "brew-co-wishlist",
  theme: "brew_theme",
  cookies: "brew_cookies",
  giftCards: "brew_gift_cards",
  eventRsvps: "brew_event_rsvps",
} as const;

export function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function saveJson<T>(key: string, value: T): void {
  localStorage.setItem(key, JSON.stringify(value));
}

export function generateId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

export function hashPassword(password: string): string {
  return btoa(password);
}

export function verifyPassword(password: string, hash: string): boolean {
  return btoa(password) === hash;
}

export function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}
