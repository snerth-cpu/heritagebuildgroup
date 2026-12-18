"use client";

import { useEffect } from "react";
import {
  captureAttribution,
  pageContext,
  readAttribution,
  sourcePagePath,
  trackEstimateCtaClick,
  trackEvent,
} from "@/lib/analytics";

function ctaLocation(anchor: Element) {
  if (anchor.closest("footer")) return "footer";
  if (anchor.closest("header")) return "header";
  if (anchor.closest(".mobile-contact-cta")) return "mobile_sticky";
  if (anchor.closest(".estimate-contact") || anchor.closest(".estimate aside")) return "estimate_aside";
  if (anchor.closest(".contact-options") || anchor.closest(".contact")) return "contact";
  if (anchor.closest(".page-hero")) return "page_hero";
  if (anchor.closest(".cta-band") || anchor.closest(".home-cta")) return "cta_band";
  return "other";
}

/** Placement for estimate CTAs. Phone and email clicks keep using `ctaLocation`. */
function estimateCtaPlacement(anchor: Element) {
  const base = ctaLocation(anchor);
  if (base !== "other") return base;
  if (anchor.closest(".hero") || anchor.closest(".case-hero") || anchor.closest(".simple-hero")) return "page_hero";
  if (anchor.closest(".service-lead__actions")) return "service_body";
  if (anchor.closest(".home-services__cta")) return "services";
  if (anchor.closest(".financing-home") || anchor.closest(".financing-compact")) return "financing";
  return "other";
}

function protocolFromHref(href: string) {
  try {
    return new URL(href, window.location.origin).protocol;
  } catch {
    return "";
  }
}

function serviceFromPage() {
  try {
    const fromQuery = new URLSearchParams(window.location.search).get("service");
    if (fromQuery) return fromQuery;
  } catch {
    /* ignore */
  }
  const path = window.location.pathname.replace(/\/$/, "") || "/";
  const match = path.match(/^\/(metal-roofing|metal-siding|barn-siding|pole-buildings|garages)(?:\/|$)/);
  return match?.[1];
}

function leadEventParams(extra?: Record<string, string | undefined>) {
  const service = serviceFromPage();
  return {
    ...pageContext(),
    ...readAttribution(),
    ...(service ? { service_slug: service } : {}),
    ...extra,
  };
}

/**
 * Tracks click-to-call, email_click, and estimate_cta_click.
 * generate_lead is owned by the native estimate form after a confirmed API save —
 * never on page visit, thank-you URL, CTA click, or legacy Jobber postMessage.
 * estimate_cta_click is a standard GA4 event (not a key event or Ads conversion).
 */
export function ConversionTracker() {
  useEffect(() => {
    captureAttribution();

    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest("a");
      if (!anchor) return;

      const href = anchor.href;
      if (!href) return;
      const protocol = protocolFromHref(href);

      // click_to_call is the Ads/GA4 event name; phone clicks are not tracked calls.
      if (protocol === "tel:") {
        trackEvent("click_to_call", {
          ...leadEventParams({
            link_url: href,
            location: ctaLocation(anchor),
          }),
          page_path: sourcePagePath(window.location.pathname),
        });
        return;
      }
      if (protocol === "mailto:") {
        trackEvent("email_click", leadEventParams({
          link_url: href,
          location: ctaLocation(anchor),
        }));
        return;
      }

      trackEstimateCtaClick({
        href,
        origin: window.location.origin,
        sourcePathname: window.location.pathname,
        placement: estimateCtaPlacement(anchor),
        linkText: anchor.textContent || "",
      });
    };

    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
    };
  }, []);

  return null;
}
