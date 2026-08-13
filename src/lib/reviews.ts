import type { Review } from "../types";
import { KEYS, generateId, loadJson, saveJson } from "./storage";
import { SEED_RATINGS } from "../data/seedReviews";

export function getAllReviews(): Review[] {
  return loadJson<Review[]>(KEYS.reviews, []);
}

export function getReviewsForItem(menuItemId: string): Review[] {
  return getAllReviews().filter((r) => r.menuItemId === menuItemId);
}

export interface AggregateRating {
  rating: number;
  count: number;
}

/** Blends the seeded "social proof" baseline with any reviews the visitor has left this session. */
export function getAggregateRating(menuItemId: string): AggregateRating {
  const seed = SEED_RATINGS[menuItemId] ?? { rating: 4.7, count: 40 };
  const live = getReviewsForItem(menuItemId);
  if (live.length === 0) return seed;

  const liveSum = live.reduce((s, r) => s + r.rating, 0);
  const totalCount = seed.count + live.length;
  const totalSum = seed.rating * seed.count + liveSum;
  return {
    rating: Math.round((totalSum / totalCount) * 10) / 10,
    count: totalCount,
  };
}

export function addReview(
  menuItemId: string,
  orderId: string,
  rating: number,
  comment: string,
  userName: string,
): Review {
  const review: Review = {
    id: generateId("rev"),
    menuItemId,
    orderId,
    rating,
    comment,
    userName,
    createdAt: new Date().toISOString(),
  };
  const all = getAllReviews();
  all.unshift(review);
  saveJson(KEYS.reviews, all);
  return review;
}

export function hasReviewedOrder(orderId: string): boolean {
  return getAllReviews().some((r) => r.orderId === orderId);
}

/** Site-wide aggregate across every menu item — used for the header badge and JSON-LD. */
export function getSiteAggregateRating(): AggregateRating {
  const ids = Object.keys(SEED_RATINGS);
  const totals = ids.map((id) => getAggregateRating(id));
  const count = totals.reduce((s, t) => s + t.count, 0);
  const sum = totals.reduce((s, t) => s + t.rating * t.count, 0);
  return { rating: Math.round((sum / count) * 10) / 10, count };
}
