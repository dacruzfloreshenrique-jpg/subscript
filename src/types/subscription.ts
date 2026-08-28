export type BillingCycle = "monthly" | "yearly";

export type SubscriptionCategory =
  | "entertainment"
  | "music"
  | "software"
  | "productivity"
  | "fitness"
  | "education"
  | "shopping"
  | "news"
  | "gaming"
  | "cloud-storage"
  | "other";

export interface Subscription {
  id: string;
  name: string;
  /** Price in dollars, as entered for the chosen billing cycle. */
  price: number;
  billingCycle: BillingCycle;
  category: SubscriptionCategory;
  createdAt: string;
}

/** Data captured by the add/edit form before an id exists. */
export interface SubscriptionDraft {
  name: string;
  price: number;
  billingCycle: BillingCycle;
  category: SubscriptionCategory;
}

export interface CategoryMeta {
  value: SubscriptionCategory;
  label: string;
  color: string;
}

export const CATEGORIES: CategoryMeta[] = [
  { value: "entertainment", label: "Entertainment", color: "#ff8f5e" },
  { value: "music", label: "Music", color: "#b7a4ff" },
  { value: "software", label: "Software", color: "#4fe7a6" },
  { value: "productivity", label: "Productivity", color: "#5cc8ff" },
  { value: "fitness", label: "Fitness", color: "#b5e048" },
  { value: "education", label: "Education", color: "#4fd8c4" },
  { value: "shopping", label: "Shopping", color: "#ff7b9c" },
  { value: "news", label: "News", color: "#f5c14e" },
  { value: "gaming", label: "Gaming", color: "#9d8cff" },
  { value: "cloud-storage", label: "Cloud Storage", color: "#8fbce0" },
  { value: "other", label: "Other", color: "#9fbca8" },
];

export const CATEGORY_MAP: Record<SubscriptionCategory, CategoryMeta> =
  Object.fromEntries(CATEGORIES.map((c) => [c.value, c])) as Record<
    SubscriptionCategory,
    CategoryMeta
  >;
