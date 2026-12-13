/**
 * Google Analytics 4 helpers.
 *
 * The measurement ID comes from NEXT_PUBLIC_GA_ID (e.g. "G-XXXXXXXXXX").
 * When it is not set, GA is not loaded and `track()` is a silent no-op,
 * so local dev and preview builds never pollute the client's reports.
 */
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

type GtagParams = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    gtag?: (command: "event", name: string, params?: GtagParams) => void;
  }
}

/** Send a GA4 event. Safe to call anywhere on the client. */
export function track(name: string, params?: GtagParams) {
  if (typeof window === "undefined" || !window.gtag) return;
  window.gtag("event", name, params);
}
