/**
 * Lightweight analytics abstraction.
 *
 * Only product-behavior events are tracked — never subscription names,
 * prices, financial details, or personal data. Swap the console logger
 * for a real provider by registering a handler with `onAnalyticsEvent`.
 */
export type AnalyticsEvent =
  | "page_view"
  | "subscription_added"
  | "subscription_edited"
  | "subscription_removed"
  | "cut_simulation_used"
  | "share_clicked"
  | "share_completed"
  | "clear_data";

export type AnalyticsProps = Record<string, string | number | boolean>;

type Handler = (event: AnalyticsEvent, props?: AnalyticsProps) => void;

const handlers = new Set<Handler>();

export function onAnalyticsEvent(handler: Handler): () => void {
  handlers.add(handler);
  return () => {
    handlers.delete(handler);
  };
}

export function track(event: AnalyticsEvent, props?: AnalyticsProps): void {
  handlers.forEach((handler) => {
    try {
      handler(event, props);
    } catch {
      /* a failing handler must never break the product */
    }
  });
  if (import.meta.env.DEV) {
    // eslint-disable-next-line no-console
    console.debug(`[analytics] ${event}`, props ?? "");
  }
}
