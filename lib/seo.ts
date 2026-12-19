import type { Metadata } from "next";

/** Production origin. Sitemap, canonical, Open Graph, and business markup use this host. */
export const PREFERRED_SITE_URL = "https://www.hbgroofing.com";

/**
 * Hosts that permanently redirect to the same path on PREFERRED_SITE_URL.
 * The bare hbgroofing.com host and both heritagebuildgroup.com hosts are included
 * so only the www roofing origin is indexed.
 */
export const LEGACY_SITE_HOSTS = [
  "hbgroofing.com",
  "heritagebuildgroup.com",
  "www.heritagebuildgroup.com",
] as const;

const NON_PREFERRED_ORIGINS = new Set([
  "https://hbgroofing.com",
  "http://hbgroofing.com",
  "https://heritagebuildgroup.com",
  "http://heritagebuildgroup.com",
  "https://www.heritagebuildgroup.com",
  "http://www.heritagebuildgroup.com",
]);

/** Ignore a stale or non-www origin so canonicals stay on the preferred host. */
export function resolveSiteUrl(configured?: string | null) {
  const value = (configured ?? "").trim().replace(/\/+$/, "");
  if (!value || NON_PREFERRED_ORIGINS.has(value)) return PREFERRED_SITE_URL;
  return value;
}

export const SITE_URL = resolveSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);
export const SITE_NAME = "HBG Roofing & Contracting";
/** Registered entity. The public brand is a d/b/a, not a separate company. */
export const LEGAL_ENTITY = "Heritage Build Group LLC";
export const LEGAL_NAME = `${LEGAL_ENTITY} d/b/a ${SITE_NAME}`;
/** Display form — must match Google Ads `phone_conversion_number` exactly. */
export const BUSINESS_PHONE = "(724) 719-7237";
export const BUSINESS_PHONE_E164 = "+17247197237";
export const BUSINESS_PHONE_HREF = `tel:${BUSINESS_PHONE_E164}`;
/** CSS class Google Ads replaces with a forwarding number (text nodes only). */
export const PHONE_TRACKING_CLASS = "hbg-phone";
/** Class on clickable tel: anchors so hrefs can be updated with the forwarding number. */
export const PHONE_LINK_CLASS = "hbg-phone-link";
export const BUSINESS_EMAIL = "scott@hbgroofing.com";
export const BUSINESS_HIC = "PA HIC #PA223621";
/** Canonical service-area statement (footer and standalone lines). */
export const SERVICE_AREA_STATEMENT = "Serving Western Pennsylvania and Northeast Ohio.";
/** Region phrase for use inside sentences (in / across / serve …). */
export const SERVICE_AREA_REGION = "Western Pennsylvania and Northeast Ohio";
/** Compact trust / eyebrow form. */
export const SERVICE_AREA_SHORT = "Western Pennsylvania · Northeast Ohio";
export const BUSINESS_TRUST_LINE =
  `PA registered & fully insured · HIC #PA223621 · ${SERVICE_AREA_SHORT}`;
export const SOCIAL_IMAGE = "/images/metal-exterior-wide.png";
export const ESTIMATE_HREF = "/estimate#estimate-form";
export const CONTACT_HREF = "/contact";
export const HOME_TITLE = "Roofing Contractors in Pittsburgh, PA | HBG Roofing & Contracting";
export const HOME_DESCRIPTION =
  "Shingle and metal roofing, siding, gutters and exterior contracting throughout Western Pennsylvania and Northeast Ohio. Financing options available.";

// Remaining before complete LocalBusiness markup:
// TODO: BUSINESS_STREET_ADDRESS, CITY, STATE, POSTAL_CODE — do not publish until approved
// TODO: VERIFIED_SOCIAL_PROFILE_URLS
// NEXT_PUBLIC_SITE_URL may override SITE_URL, except the old domain and the non-www host.

export function absoluteUrl(path = "/") {
  if (path === "/" || path === "") return SITE_URL;
  return new URL(path, SITE_URL).toString();
}

export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
}): Metadata {
  const imageUrl = absoluteUrl(SOCIAL_IMAGE);
  const pageUrl = absoluteUrl(path);
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: pageUrl },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: SITE_NAME,
      title,
      description,
      url: pageUrl,
      images: [{ url: imageUrl, width: 1536, height: 1152, alt: "Completed black metal roofing and siding project by HBG Roofing & Contracting" }],
    },
    twitter: { card: "summary_large_image", title, description, images: [imageUrl] },
  };
}

export const serviceAreas = [
  { name: "Pittsburgh", label: "Greater Pittsburgh", href: "/service-areas/pittsburgh-pa" },
  { name: "Cranberry Township", label: "Cranberry Township", href: "/service-areas/cranberry-township-pa" },
  { name: "Butler County", label: "Butler County", href: "/service-areas/butler-county-pa" },
  { name: "Mercer County", label: "Mercer County", href: "/service-areas/mercer-county-pa" },
  { name: "Erie County", label: "Erie County", href: "/service-areas/erie-county-pa" },
] as const;

/** Areas we serve, including those without a dedicated landing page. */
export const serviceAreaNames = [
  "Western Pennsylvania",
  "Greater Pittsburgh",
  "Cranberry Township",
  "Butler County",
  "Mercer County",
  "Erie County",
  "Northeast Ohio",
] as const;

export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": ["Organization", "LocalBusiness", "GeneralContractor", "RoofingContractor"],
  "@id": `${SITE_URL}/#business`,
  name: SITE_NAME,
  legalName: LEGAL_NAME,
  alternateName: ["Heritage Build Group", "Heritage Build Group LLC", "HBG Construction"],
  url: SITE_URL,
  telephone: "+1-724-719-7237",
  email: BUSINESS_EMAIL,
  logo: absoluteUrl("/brand/hbg-roofing-primary-black.png"),
  image: absoluteUrl(SOCIAL_IMAGE),
  description:
    `HBG Roofing & Contracting installs metal roofing and metal siding, and builds pole buildings and detached garages in ${SERVICE_AREA_REGION}.`,
  areaServed: [
    { "@type": "AdministrativeArea", name: "Western Pennsylvania" },
    { "@type": "City", name: "Pittsburgh", containedInPlace: { "@type": "State", name: "Pennsylvania" } },
    { "@type": "AdministrativeArea", name: "Greater Pittsburgh" },
    { "@type": "City", name: "Cranberry Township", containedInPlace: { "@type": "State", name: "Pennsylvania" } },
    { "@type": "AdministrativeArea", name: "Butler County, Pennsylvania" },
    { "@type": "AdministrativeArea", name: "Mercer County, Pennsylvania" },
    { "@type": "AdministrativeArea", name: "Erie County, Pennsylvania" },
    { "@type": "AdministrativeArea", name: "Northeast Ohio" },
  ],
  knowsAbout: [
    "Metal roofing",
    "Standing seam metal roofing",
    "Exposed-fastener metal roofing",
    "Residential exposed-fastener metal roofing",
    "Metal siding",
    "Residential board-and-batten metal siding",
    "Barn siding replacement",
    "Pole buildings",
    "Pole building construction",
    "Post-frame construction",
    "Barns",
    "Garage construction",
    "Detached garage construction",
    "Commercial exterior construction",
    "Commercial metal roofing",
    "Commercial metal siding",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Exterior & Building Construction Services",
    itemListElement: [
      "Metal Roofing",
      "Metal Siding",
      "Barn Siding Replacement",
      "Pole Buildings",
      "Garages",
      "Commercial Exterior Construction",
      "Residential Board-and-Batten Metal Siding",
    ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
  },
};
