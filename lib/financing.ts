/**
 * Centralized Acorn Finance configuration for HBG Roofing & Contracting.
 *
 * Override with `NEXT_PUBLIC_ACORN_APPLICATION_URL` if the personalized link changes.
 * Dealer code UKVM8 is HBG’s enrolled Acorn partner ID.
 */

export const ACORN_DEALER_CODE = "UKVM8";

const ACORN_DEFAULT_APPLICATION_URL =
  `https://www.acornfinance.com/pre-qualify/?d=${ACORN_DEALER_CODE}&utm_medium=web_pre_qual_banner`;

/** Personalized Acorn Finance application URL — env override or enrolled default. */
export const ACORN_APPLICATION_URL = (
  process.env.NEXT_PUBLIC_ACORN_APPLICATION_URL || ACORN_DEFAULT_APPLICATION_URL
).trim();

/** True when a personalized Acorn URL is configured (env or enrolled default). */
export const isAcornApplicationLive = /^https:\/\//i.test(ACORN_APPLICATION_URL);

/**
 * Application URL with placement-specific `utm_medium` for Acorn/channel reporting.
 * Falls back cleanly if the stored URL cannot be parsed.
 */
export function acornApplicationUrl(utmMedium = "web_pre_qual") {
  try {
    const url = new URL(ACORN_APPLICATION_URL);
    url.searchParams.set("utm_medium", utmMedium);
    if (!url.searchParams.get("d")) url.searchParams.set("d", ACORN_DEALER_CODE);
    return url.toString();
  } catch {
    return ACORN_APPLICATION_URL;
  }
}

/** Official Acorn horizontal banner asset (partner-approved). */
export const ACORN_BANNER = {
  src: "https://fs.acornfinance.com/banners/acorn-finance-banner-easy-payment-options-horizontal-small.png",
  alt: "Acorn Finance apply and get affordable payment options from multiple lenders",
  width: 468,
  height: 60,
} as const;

export const FINANCING_HREF = "/financing";
export const FINANCING_PAGE_PATH = "/financing";

export const FINANCING_ANNOUNCEMENT = "Upgrade Your Home Now. Pay Over Time.";
export const FINANCING_CTA_LABEL = "Explore Financing Options";
export const FINANCING_APPLY_LABEL = "Check Prequalified Offers";

export const FINANCING_META_TITLE = "Home Improvement Financing | Flexible Options";
export const FINANCING_META_DESCRIPTION =
  "Flexible home improvement financing for HBG Roofing & Contracting projects across Western Pennsylvania and Northeast Ohio. Check prequalified offers with no impact to your credit score to get started.";

/** Approved credit-check wording from Acorn Finance contractor materials. */
export const FINANCING_CREDIT_EXPLANATION =
  "Prequalification uses a soft credit check and will not impact your credit score. A hard inquiry may occur only if you choose an offer and proceed with a lender.";

/** Approved marketing claims aligned with Acorn Finance contractor materials. */
export const FINANCING_HIGHLIGHTS = [
  {
    title: "Flexible financing up to $100,000",
    copy: "Acorn Finance’s network of lenders offers home improvement loans from $1,000 up to $100,000 for qualified homeowners.",
  },
  {
    title: "Multiple lending partners",
    copy: "Compare personalized offers from a marketplace of lenders so you can choose terms that fit your project and budget.",
  },
  {
    title: "No impact to check prequalified offers",
    copy: FINANCING_CREDIT_EXPLANATION,
  },
  {
    title: "Built for home improvement projects",
    copy: "Financing options for roofing, siding, windows, doors, decks, garages, and other exterior and construction projects.",
  },
] as const;

export const FINANCING_PROCESS = [
  [
    "01",
    "Explore options",
    "Review financing details and request a free project estimate from HBG.",
  ],
  [
    "02",
    "Check offers",
    "Complete a short online application to see prequalified offers—soft credit check only to start.",
  ],
  [
    "03",
    "Choose & proceed",
    "Compare rates and terms, select an offer, and move forward with your project.",
  ],
] as const;

/**
 * Required disclosures based on Acorn Finance public marketing materials and terms.
 * Do not claim 0% APR, guaranteed approval, or specific monthly payments.
 */
export const FINANCING_DISCLOSURE = `Financing is provided through Acorn Finance, a lending marketplace—not a bank or lender. Heritage Build Group LLC d/b/a HBG Roofing & Contracting does not make loans or credit decisions. All loans and other financial products are subject to credit review and approval by participating lenders. Rates, terms, APRs, fees, and eligibility vary by lender and by applicant. Not all applicants will be approved. Checking for prequalified offers typically involves a soft credit inquiry that does not impact your credit score; a hard credit inquiry may occur if you select an offer and proceed with a lender, which could affect your credit score. Funding times vary if approved. This page does not constitute an offer or solicitation to lend.`;
