/**
 * Centralized Acorn Finance configuration for HBG Construction.
 *
 * Set `NEXT_PUBLIC_ACORN_APPLICATION_URL` to HBG’s personalized Acorn application
 * URL once enrollment is confirmed. Until then, financing CTAs link to `/financing`
 * and do not open an external application (compliance: no functional apply buttons).
 */

/** Personalized Acorn Finance application URL — update via env or this fallback. */
export const ACORN_APPLICATION_URL = (
  process.env.NEXT_PUBLIC_ACORN_APPLICATION_URL || ""
).trim();

/** True only when a personalized Acorn URL is configured. */
export const isAcornApplicationLive = /^https:\/\//i.test(ACORN_APPLICATION_URL);

export const FINANCING_HREF = "/financing";
export const FINANCING_PAGE_PATH = "/financing";

export const FINANCING_ANNOUNCEMENT = "Upgrade Your Home Now. Pay Over Time.";
export const FINANCING_CTA_LABEL = "Explore Financing Options";
export const FINANCING_APPLY_LABEL = "Check Prequalified Offers";

export const FINANCING_META_TITLE = "Home Improvement Financing | Flexible Options";
export const FINANCING_META_DESCRIPTION =
  "Flexible home improvement financing for HBG Construction projects across Western Pennsylvania and Northeast Ohio. Check prequalified offers with no impact to your credit score to get started.";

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
    copy: "Prequalification uses a soft credit check and will not impact your credit score. A hard inquiry may occur only if you choose an offer and proceed with a lender.",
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
export const FINANCING_DISCLOSURE = `Financing is provided through Acorn Finance, a lending marketplace—not a bank or lender. HBG Construction does not make loans or credit decisions. All loans and other financial products are subject to credit review and approval by participating lenders. Rates, terms, APRs, fees, and eligibility vary by lender and by applicant. Not all applicants will be approved. Checking for prequalified offers typically involves a soft credit inquiry that does not impact your credit score; a hard credit inquiry may occur if you select an offer and proceed with a lender, which could affect your credit score. Funding times vary if approved. This page does not constitute an offer or solicitation to lend.`;
