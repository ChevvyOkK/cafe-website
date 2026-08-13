import type { LoyaltyTier } from "../types";

export interface TierInfo {
  tier: LoyaltyTier;
  label: string;
  emoji: string;
  min: number;
  max: number;
}

export const TIERS: TierInfo[] = [
  { tier: "bronze", label: "Bronze", emoji: "☕", min: 0, max: 499 },
  { tier: "silver", label: "Silver", emoji: "⭐", min: 500, max: 999 },
  { tier: "gold", label: "Gold", emoji: "👑", min: 1000, max: 2499 },
  { tier: "diamond", label: "Diamond", emoji: "💎", min: 2500, max: Infinity },
];

export function getTier(points: number): TierInfo {
  return TIERS.find((t) => points >= t.min && points <= t.max) ?? TIERS[0];
}

export function getNextTier(points: number): TierInfo | null {
  const idx = TIERS.findIndex((t) => points >= t.min && points <= t.max);
  return idx < TIERS.length - 1 ? TIERS[idx + 1] : null;
}

export function getTierProgress(points: number): number {
  const current = getTier(points);
  const next = getNextTier(points);
  if (!next) return 100;
  const range = next.min - current.min;
  const progress = points - current.min;
  return Math.min(100, Math.round((progress / range) * 100));
}
