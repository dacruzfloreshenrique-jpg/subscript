import type { BillingCycle, Subscription, SubscriptionCategory } from "../types/subscription";
import { CATEGORY_MAP } from "../types/subscription";

export const STORAGE_KEY = "subscription_leak_subscriptions";

const BILLING_CYCLES: BillingCycle[] = ["monthly", "yearly"];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function sanitize(raw: unknown): Subscription | null {
  if (!isRecord(raw)) return null;
  const { id, name, price, billingCycle, category, createdAt } = raw;
  if (typeof id !== "string" || !id) return null;
  if (typeof name !== "string" || !name.trim()) return null;
  if (typeof price !== "number" || !Number.isFinite(price) || price < 0) return null;
  if (typeof billingCycle !== "string" || !BILLING_CYCLES.includes(billingCycle as BillingCycle)) {
    return null;
  }
  const safeCategory: SubscriptionCategory =
    typeof category === "string" && category in CATEGORY_MAP
      ? (category as SubscriptionCategory)
      : "other";
  return {
    id,
    name: name.trim().slice(0, 60),
    price: Math.min(Math.round(price * 100) / 100, 99999.99),
    billingCycle: billingCycle as BillingCycle,
    category: safeCategory,
    createdAt: typeof createdAt === "string" ? createdAt : new Date().toISOString(),
  };
}

export function makeId(): string {
  try {
    if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
      return crypto.randomUUID();
    }
  } catch {
    /* fall through */
  }
  return `sub_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
}

/** Loads subscriptions; never throws, tolerates missing/malformed data. */
export function loadSubscriptions(): Subscription[] {
  try {
    if (typeof window === "undefined" || !window.localStorage) return [];
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map(sanitize)
      .filter((s): s is Subscription => s !== null);
  } catch {
    return [];
  }
}

export function saveSubscriptions(subs: Subscription[]): void {
  try {
    if (typeof window === "undefined" || !window.localStorage) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(subs));
  } catch {
    /* storage may be unavailable (private mode, quota) — the app still works in-memory */
  }
}
