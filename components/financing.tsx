"use client";

import Link from "next/link";
import {
  ACORN_BANNER,
  FINANCING_APPLY_LABEL,
  FINANCING_CREDIT_EXPLANATION,
  FINANCING_CTA_LABEL,
  FINANCING_DISCLOSURE,
  FINANCING_HREF,
  acornApplicationUrl,
  isAcornApplicationLive,
} from "@/lib/financing";
import { trackFinancingClick } from "@/lib/analytics";
import { PhoneLink } from "@/components/phone-link";
import { ESTIMATE_HREF } from "@/lib/seo";
import { Button } from "@/components/ui";

type FinancingLocation =
  | "homepage_hero"
  | "homepage_section"
  | "nav"
  | "footer"
  | "service_compact"
  | "financing_page"
  | "financing_page_apply"
  | "financing_page_banner"
  | "other";

type FinancingCtaProps = {
  location: FinancingLocation;
  children?: React.ReactNode;
  className?: string;
  /** When true and Acorn URL is live, opens the external application. */
  apply?: boolean;
  light?: boolean;
};

function utmForLocation(location: FinancingLocation) {
  switch (location) {
    case "homepage_hero":
      return "web_pre_qual_home_hero";
    case "homepage_section":
      return "web_pre_qual_home";
    case "service_compact":
      return "web_pre_qual_service";
    case "financing_page":
    case "financing_page_apply":
      return "web_pre_qual_page";
    case "financing_page_banner":
      return "web_pre_qual_banner";
    case "nav":
      return "web_pre_qual_nav";
    case "footer":
      return "web_pre_qual_footer";
    default:
      return "web_pre_qual";
  }
}

/**
 * Financing CTA — fires `financing_click` only (never `generate_lead`).
 * Apply links open HBG’s personalized Acorn pre-qualify URL when live.
 */
export function FinancingCta({
  location,
  children,
  className = "button",
  apply = false,
  light = false,
}: FinancingCtaProps) {
  const label = children || (apply ? FINANCING_APPLY_LABEL : FINANCING_CTA_LABEL);
  const openExternal = apply && isAcornApplicationLive;
  const classes = `${className}${light ? " button--light" : ""}`.trim();

  if (openExternal) {
    const href = acornApplicationUrl(utmForLocation(location));
    return (
      <a
        className={classes}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() =>
          trackFinancingClick({
            location,
            destination: "acorn_application",
            cta_label: typeof label === "string" ? label : FINANCING_APPLY_LABEL,
          })
        }
      >
        {label}
        <span>↗</span>
      </a>
    );
  }

  return (
    <Link
      className={classes}
      href={FINANCING_HREF}
      onClick={() =>
        trackFinancingClick({
          location,
          destination: "financing_page",
          cta_label: typeof label === "string" ? label : FINANCING_CTA_LABEL,
        })
      }
    >
      {label}
      <span>↗</span>
    </Link>
  );
}

/** Official Acorn partner banner — tracked as financing_click, not generate_lead. */
export function AcornFinanceBanner({
  location = "financing_page_banner",
  className = "",
}: {
  location?: FinancingLocation;
  className?: string;
}) {
  if (!isAcornApplicationLive) return null;

  const href = acornApplicationUrl(utmForLocation(location));

  return (
    <a
      className={`acorn-banner${className ? ` ${className}` : ""}`}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() =>
        trackFinancingClick({
          location,
          destination: "acorn_application",
          cta_label: "acorn_banner",
        })
      }
    >
      {/* External partner asset — plain img matches Acorn’s approved embed. */}
      <img
        id="acornBanner"
        src={ACORN_BANNER.src}
        alt={ACORN_BANNER.alt}
        width={ACORN_BANNER.width}
        height={ACORN_BANNER.height}
        loading="lazy"
        decoding="async"
      />
    </a>
  );
}

/** Full homepage financing section — HBG editorial language only (no partner banner art). */
export function FinancingHomeSection() {
  return (
    <section className="financing-home wrap" aria-labelledby="financing-home-heading">
      <div className="financing-home__grid">
        <div>
          <p className="eyebrow">FLEXIBLE FINANCING</p>
          <h2 id="financing-home-heading">UPGRADE YOUR HOME NOW. PAY OVER TIME.</h2>
        </div>
        <div className="financing-home__body">
          <p>
            Financing options through Acorn Finance for roofing, siding, windows, doors, garages,
            and other exterior projects. Check prequalified offers with no impact to your credit
            score, then request a free estimate when you&apos;re ready.
          </p>
          <div className="button-row financing-home__actions">
            <FinancingCta location="homepage_section" />
            <Link className="text-button text-button--ink" href={ESTIMATE_HREF}>
              Get a free estimate <span>↗</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Compact financing callout for service pages — sits near estimate CTAs. */
export function FinancingCompact({
  context = "your project",
  showDetailsLink = false,
  embedded = false,
}: {
  context?: string;
  /** When the apply button leaves the site, also link to the HBG financing page. */
  showDetailsLink?: boolean;
  /** Section heading is already on the page. */
  embedded?: boolean;
}) {
  return (
    <aside className="financing-compact" aria-label="Financing options">
      <div className="financing-compact__inner">
        <div>
          {embedded ? null : <p className="eyebrow">FLEXIBLE FINANCING</p>}
          {embedded ? null : <h3>Pay over time for {context}.</h3>}
          <p>
            Explore financing options up to $100,000 through Acorn Finance. Checking prequalified
            offers does not impact your credit score.
          </p>
        </div>
        <div className="button-row">
          {isAcornApplicationLive ? (
            <FinancingCta location="service_compact" apply className="button button--ghost" />
          ) : (
            <FinancingCta location="service_compact" className="button button--ghost">
              {showDetailsLink ? "FINANCING DETAILS" : undefined}
            </FinancingCta>
          )}
          {showDetailsLink && isAcornApplicationLive ? (
            <FinancingCta location="service_compact" className="text-button text-button--ink">
              FINANCING DETAILS
            </FinancingCta>
          ) : null}
        </div>
      </div>
      <p className="financing-compact__note">
        Subject to credit approval. Rates, terms, and eligibility vary by lender.
      </p>
    </aside>
  );
}

/** Dedicated financing page body sections. */
export function FinancingPageContent() {
  return (
    <>
      <section className="simple-hero wrap financing-hero">
        <h1>Home improvement financing</h1>
        <p>
          Planning a roof, siding, or another exterior project? We’ll put the cost in writing. If you’d rather pay over time, you can check financing offers through Acorn Finance.
        </p>
        <div className="button-row financing-hero__actions">
          {isAcornApplicationLive ? (
            <FinancingCta location="financing_page_apply" apply>
              Check offers through Acorn Finance
            </FinancingCta>
          ) : (
            <Button href={ESTIMATE_HREF}>Get a free estimate</Button>
          )}
          {isAcornApplicationLive ? (
            <Link className="text-button text-button--ink" href={ESTIMATE_HREF}>
              Get a free estimate
            </Link>
          ) : null}
        </div>
        {!isAcornApplicationLive ? (
          <p className="financing-pending" role="status">
            Online applications open once our personalized Acorn Finance link is confirmed. In the
            meantime, request a free estimate and we&apos;ll help you explore financing options.
          </p>
        ) : null}
      </section>

      <section className="financing-how wrap" aria-labelledby="financing-how-heading">
        <h2 id="financing-how-heading">How it works</h2>
        <ol>
          <li>Get a written estimate from HBG.</li>
          <li>Check prequalified offers through Acorn.</li>
          <li>Review any offer with the lender.</li>
        </ol>
        <p className="financing-credit">{FINANCING_CREDIT_EXPLANATION}</p>
        <p className="financing-phone">
          <PhoneLink />
        </p>
      </section>

      <section className="financing-disclosure wrap" aria-label="Financing disclosures">
        <p>{FINANCING_DISCLOSURE}</p>
        <p>
          Learn more about Acorn Finance at{" "}
          <a
            className="text-link"
            href="https://www.acornfinance.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            acornfinance.com
          </a>
          .
        </p>
      </section>
    </>
  );
}
