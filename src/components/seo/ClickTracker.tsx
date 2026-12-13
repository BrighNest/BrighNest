"use client";

import { useEffect } from "react";
import { track } from "@/lib/analytics";

/**
 * One delegated click listener that reports the local-business conversions
 * GA4 can't see on its own: phone taps, email clicks and Instagram visits.
 * Works for every link on the site without touching each component.
 *
 * Events (mark `phone_call_click` and `generate_lead` as Key events in GA):
 * - phone_call_click — any tel: link
 * - email_click      — any mailto: link
 * - social_click     — Instagram link
 */
export function ClickTracker() {
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const link = (e.target as Element | null)?.closest?.("a[href]");
      if (!link) return;
      const href = link.getAttribute("href") ?? "";
      const location = link.closest("header, footer, [data-track-area]")
        ?.tagName.toLowerCase();
      const params = {
        link_url: href,
        page_path: window.location.pathname,
        link_location: location ?? "content",
      };

      if (href.startsWith("tel:")) track("phone_call_click", params);
      else if (href.startsWith("mailto:")) track("email_click", params);
      else if (href.includes("instagram.com"))
        track("social_click", { ...params, network: "instagram" });
    }

    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}
