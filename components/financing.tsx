"use client";

import Link from "next/link";
import {
  ACORN_BANNER,
  FINANCING_ANNOUNCEMENT,
  FINANCING_APPLY_LABEL,
  FINANCING_CTA_LABEL,
  FINANCING_DISCLOSURE,
  FINANCING_HIGHLIGHTS,
  FINANCING_HREF,
  FINANCING_PROCESS,
  acornApplicationUrl,
  isAcornApplicationLive,
} from "@/lib/financing";
import { trackFinancingClick } from "@/lib/analytics";
import { ESTIMATE_HREF } from "@/lib/seo";
import { Button } from "@/components/ui";

type FinancingLocation =
  | "announcement_bar"
  | "homepage_section"
  | "homepage_banner"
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
    case "announcement_bar":
      return "web_pre_qual_announcement";
    case "homepage_section":
      return "web_pre_qual_home";
    case "homepage_banner":
      return "web_pre_qual_banner_home";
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

/** Slim homepage announcement bar — prominent but not intrusive. */
export function FinancingAnnouncementBar() {
  return (
    <aside className="financing-bar" aria-label="Financing announcement">
      <div className="wrap financing-bar__inner">
        <p className="financing-bar__message">{FINANCING_ANNOUNCEMENT}</p>
        <FinancingCta location="announcement_bar" className="financing-bar__link">
          {FINANCING_CTA_LABEL}
        </FinancingCta>
      </div>
    </aside>
  );
}

/** Full homepage financing section. */
export function FinancingHomeSection() {
  return (
    <section className="financing-home wrap" aria-labelledby="financing-home-heading">
      <div className="financing-home__grid">
        <div>
          <p className="eyebrow">HOME IMPROVEMENT FINANCING</p>
          <h2 id="financing-home-heading">UPGRADE YOUR HOME NOW. PAY OVER TIME.</h2>
        </div>
        <div className="financing-home__body">
          <p>
            Flexible financing through Acorn Finance helps homeowners move forward on roofing,
            siding, windows, doors, garages, and other exterior projects—with prequalified offers
            you can check without impacting your credit score.
          </p>
          <div className="button-row financing-home__actions">
            {isAcornApplicationLive ? (
              <FinancingCta location="homepage_section" apply />
            ) : (
              <FinancingCta location="homepage_section" />
            )}
            <Link className="text-button text-button--ink" href={ESTIMATE_HREF}>
              REQUEST A FREE ESTIMATE <span>↗</span>
            </Link>
          </div>
          <AcornFinanceBanner location="homepage_banner" className="acorn-banner--home" />
        </div>
      </div>
    </section>
  );
}

/** Compact financing callout for service pages — sits near estimate CTAs. */
export function FinancingCompact({
  context = "your project",
}: {
  context?: string;
}) {
  return (
    <aside className="financing-compact" aria-label="Financing options">
      <div className="financing-compact__inner">
        <div>
          <p className="eyebrow">FLEXIBLE FINANCING</p>
          <h3>Pay over time for {context}.</h3>
          <p>
            Explore financing options up to $100,000 through Acorn Finance. Checking prequalified
            offers does not impact your credit score.
          </p>
        </div>
        {isAcornApplicationLive ? (
          <FinancingCta location="service_compact" apply className="button button--ghost" />
        ) : (
          <FinancingCta location="service_compact" className="button button--ghost" />
        )}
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
        <p className="eyebrow">HOME IMPROVEMENT FINANCING</p>
        <h1>FLEXIBLE FINANCING FOR YOUR NEXT PROJECT.</h1>
        <p>
          HBG Construction partners with Acorn Finance so homeowners can explore financing options
          for roofing, siding, windows, doors, decks, garages, and other home improvement work—
          with flexible amounts up to $100,000 for qualified applicants.
        </p>
        <div className="button-row">
          {isAcornApplicationLive ? (
            <FinancingCta location="financing_page_apply" apply />
          ) : (
            <Button href={ESTIMATE_HREF}>REQUEST A FREE ESTIMATE</Button>
          )}
          {isAcornApplicationLive ? (
            <Link className="text-button text-button--ink" href={ESTIMATE_HREF}>
              REQUEST A FREE ESTIMATE <span>↗</span>
            </Link>
          ) : null}
        </div>
        <AcornFinanceBanner location="financing_page_banner" className="acorn-banner--page" />
        {!isAcornApplicationLive ? (
          <p className="financing-pending" role="status">
            Online applications open once our personalized Acorn Finance link is confirmed. In the
            meantime, request a free estimate and we&apos;ll help you explore financing options.
          </p>
        ) : null}
      </section>

      <section className="financing-benefits wrap" aria-labelledby="financing-benefits-heading">
        <div className="section-head">
          <p className="eyebrow">WHY FINANCE WITH HBG</p>
          <h2 id="financing-benefits-heading">BUILT FOR HOMEOWNERS READY TO START.</h2>
        </div>
        <div className="financing-benefits__grid">
          {FINANCING_HIGHLIGHTS.map((item) => (
            <article key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="process wrap" aria-labelledby="financing-process-heading">
        <div className="section-head">
          <p className="eyebrow">HOW IT WORKS</p>
          <h2 id="financing-process-heading">A SIMPLE APPLICATION PROCESS.</h2>
        </div>
        <div className="process__grid process__grid--three">
          {FINANCING_PROCESS.map(([n, t, c]) => (
            <article key={n}>
              <span>{n}</span>
              <h3>{t}</h3>
              <p>{c}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="financing-projects wrap" aria-labelledby="financing-projects-heading">
        <div className="home-heading home-heading--split">
          <div>
            <p className="eyebrow">PROJECT TYPES</p>
            <h2 id="financing-projects-heading">FINANCING FOR THE WORK YOU NEED.</h2>
          </div>
          <p>
            Use financing toward a wide range of exterior and construction projects—paired with a
            clear written estimate from HBG.
          </p>
        </div>
        <ul className="financing-projects__list">
          {[
            "Roofing",
            "Siding",
            "Windows & doors",
            "Garages & garage doors",
            "Pole buildings",
            "Decks & outdoor living",
            "Additions",
            "Commercial exteriors",
          ].map((label) => (
            <li key={label}>{label}</li>
          ))}
        </ul>
      </section>

      <section className="cta-band financing-cta-band">
        <div className="wrap">
          <div>
            <p className="eyebrow">NEXT STEP</p>
            <h2>READY TO EXPLORE FINANCING?</h2>
            <p className="cta-band__copy">
              {isAcornApplicationLive
                ? "Check prequalified offers or request a free estimate—we'll help you plan the project and the payment path that fits."
                : "Request a free estimate and we'll help you plan the project and walk through financing options."}
            </p>
          </div>
          <div className="button-row cta-band__actions">
            {isAcornApplicationLive ? (
              <FinancingCta location="financing_page_apply" apply light />
            ) : null}
            <Button href={ESTIMATE_HREF} light>
              REQUEST A FREE ESTIMATE
            </Button>
          </div>
        </div>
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
