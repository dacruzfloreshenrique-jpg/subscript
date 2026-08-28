import type { Subscription, SubscriptionCategory } from "../types/subscription";

/**
 * All money math is done in integer cents to avoid accumulating
 * floating-point display errors. Rounding happens only at the edge
 * (formatting) or where a split is genuinely fractional.
 */
export const toCents = (dollars: number): number => Math.round(dollars * 100);

/** Monthly equivalent, in cents. */
export function calculateMonthlyCost(sub: Subscription): number {
  const cents = toCents(sub.price);
  return sub.billingCycle === "monthly" ? cents : Math.round(cents / 12);
}

/** Yearly equivalent, in cents. */
export function calculateYearlyCost(sub: Subscription): number {
  const cents = toCents(sub.price);
  return sub.billingCycle === "monthly" ? cents * 12 : cents;
}

/** Daily cost in (fractional) cents — round only when formatting. */
export function calculateDailyCost(yearlyCents: number): number {
  return yearlyCents / 365;
}

export function calculateTotalMonthlyCost(subs: Subscription[]): number {
  return subs.reduce((sum, s) => sum + calculateMonthlyCost(s), 0);
}

export function calculateTotalYearlyCost(subs: Subscription[]): number {
  return subs.reduce((sum, s) => sum + calculateYearlyCost(s), 0);
}

export interface CategoryTotal {
  category: SubscriptionCategory;
  yearlyCents: number;
  count: number;
}

/** Yearly spending grouped by category, sorted descending. */
export function calculateCategoryTotals(subs: Subscription[]): CategoryTotal[] {
  const map = new Map<SubscriptionCategory, CategoryTotal>();
  for (const s of subs) {
    const existing = map.get(s.category) ?? {
      category: s.category,
      yearlyCents: 0,
      count: 0,
    };
    existing.yearlyCents += calculateYearlyCost(s);
    existing.count += 1;
    map.set(s.category, existing);
  }
  return [...map.values()].sort((a, b) => b.yearlyCents - a.yearlyCents);
}

/** Top subscriptions by yearly cost (descending). */
export function getBiggestLeaks(subs: Subscription[], limit = 5): Subscription[] {
  return [...subs]
    .sort((a, b) => calculateYearlyCost(b) - calculateYearlyCost(a))
    .slice(0, limit);
}

export interface PotentialSavings {
  yearlyCents: number;
  monthlyCents: number;
  dailyCents: number;
  count: number;
}

export function calculatePotentialSavings(
  subs: Subscription[],
  selectedIds: ReadonlySet<string>,
): PotentialSavings {
  const selected = subs.filter((s) => selectedIds.has(s.id));
  const yearlyCents = selected.reduce((sum, s) => sum + calculateYearlyCost(s), 0);
  return {
    yearlyCents,
    monthlyCents: Math.round(yearlyCents / 12),
    dailyCents: calculateDailyCost(yearlyCents),
    count: selected.length,
  };
}
