export const MAX_NAME_LENGTH = 60;
export const MAX_PRICE = 99999.99;

export function validateName(raw: string): string | null {
  const name = raw.trim();
  if (!name) return "Add a subscription name.";
  if (name.length > MAX_NAME_LENGTH) return "Keep the name under 60 characters.";
  return null;
}

export type PriceValidation =
  | { ok: true; value: number }
  | { ok: false; error: string };

export function validatePrice(raw: string): PriceValidation {
  const trimmed = raw.trim();
  if (!trimmed) return { ok: false, error: "Enter a valid price." };
  if (trimmed.startsWith("-")) return { ok: false, error: "Price can't be negative." };

  // digits, optional single dot, at most 2 decimals
  if (!/^\d+(\.\d{1,2})?$/.test(trimmed) && !/^\.\d{1,2}$/.test(trimmed)) {
    return { ok: false, error: "Enter a valid price." };
  }

  const value = Number(trimmed);
  if (!Number.isFinite(value)) return { ok: false, error: "Enter a valid price." };
  if (value < 0) return { ok: false, error: "Price can't be negative." };
  if (value > MAX_PRICE) {
    return { ok: false, error: "Price can't be more than $99,999.99." };
  }
  return { ok: true, value };
}

/** Keeps a controlled price input to digits + one dot + 2 decimals. */
export function sanitizePriceInput(raw: string): string {
  let value = raw.replace(/[^\d.]/g, "");
  const firstDot = value.indexOf(".");
  if (firstDot !== -1) {
    value =
      value.slice(0, firstDot + 1) + value.slice(firstDot + 1).replace(/\./g, "");
  }
  const [whole, decimals] = value.split(".");
  const safeWhole = (whole ?? "").slice(0, 5);
  if (decimals !== undefined) return `${safeWhole}.${decimals.slice(0, 2)}`;
  return safeWhole;
}
