const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

const usdWhole = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

/** Format integer (or fractional, mid-animation) cents as USD. */
export function formatMoney(cents: number): string {
  return usd.format(cents / 100);
}

/** Whole-dollar formatting, used in share copy ("$1,656"). */
export function formatMoneyWhole(cents: number): string {
  return usdWhole.format(Math.round(cents / 100));
}

/** "$0" instead of "$0.00" for empty-state metrics. */
export function formatMoneyOrZero(cents: number): string {
  return cents === 0 ? "$0" : formatMoney(cents);
}
