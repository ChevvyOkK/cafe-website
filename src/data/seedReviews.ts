/** Baseline "already collected" ratings per menu item, blended with live reviews from storage. */
export const SEED_RATINGS: Record<string, { rating: number; count: number }> = {
  espresso: { rating: 4.8, count: 214 },
  cappuccino: { rating: 4.9, count: 341 },
  "flat-white": { rating: 4.9, count: 288 },
  "oat-cortado": { rating: 4.7, count: 96 },
  "v60-pour-over": { rating: 4.8, count: 152 },
  "cold-brew": { rating: 4.6, count: 173 },
  "matcha-latte": { rating: 4.7, count: 121 },
  "chai-latte": { rating: 4.6, count: 88 },
  "butter-croissant": { rating: 4.9, count: 260 },
  "banana-bread": { rating: 4.8, count: 145 },
  "avocado-toast": { rating: 4.7, count: 199 },
  "almond-cake": { rating: 4.8, count: 102 },
};
