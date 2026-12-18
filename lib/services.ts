import { barnProjectImagesFlat, poleBuildingBoardAndBatten } from "@/lib/projects";
import { absoluteUrl, ESTIMATE_HREF, SERVICE_AREA_REGION, SERVICE_AREA_SHORT, SITE_URL } from "@/lib/seo";

export type ServiceSlug =
  | "metal-roofing"
  | "metal-siding"
  | "barn-siding"
  | "pole-buildings"
  | "garages"
  | "shingle-roofing"
  | "vinyl-siding"
  | "fiber-cement-siding"
  | "window-replacement"
  | "door-replacement";

export type ServiceFaq = {
  question: string;
  answer: string;
  /** Phrase inside `answer` that should link on the page. Schema text stays plain. */
  answerLink?: { href: string; text: string };
};

export type ServicePhoto = {
  src: string;
  alt: string;
  position?: string;
  contain?: boolean;
  /** When true, UI must label the image as representative — not an HBG project photo. */
  representative?: boolean;
  caption?: string;
};

/** Shared caption for non-HBG imagery on expanded service pages. */
export const REPRESENTATIVE_IMAGE_CAPTION = "Representative image — not an HBG project";

export type LeadService = {
  slug: ServiceSlug;
  path: `/${ServiceSlug}`;
  navLabel: string;
  /** When false, omit from homepage “What We Build” cards (page still exists for Ads/SEO). */
  showOnHome?: boolean;
  cardTitle: string;
  cardCopy: string;
  cardKind: string;
  /** Suggested Ads / SEO headline (sentence case). */
  headline: string;
  /** Display title in page hero (site style: condensed uppercase). */
  heroTitle: string;
  kicker: string;
  heroCopy: string;
  heroKind: string;
  heroContain?: boolean;
  metaTitle: string;
  metaDescription: string;
  lead: string;
  body: string[];
  depth: [{ eyebrow: string; title: string; copy: string }, { eyebrow: string; title: string; copy: string }];
  photos: ServicePhoto[];
  related: { label: string; href: string }[];
  faqs: ServiceFaq[];
  /** Optional How It Works heading override (site style: condensed uppercase). */
  processTitle?: string;
  /** Optional How It Works steps: [number, title, copy]. */
  processSteps?: readonly [string, string, string][];
  /** Optional service-area intro copy under the area links heading. */
  serviceAreaCopy?: string;
  /** Jobber project-type label visitors should pick (and that Jobber should offer). */
  projectTypeLabel: string;
  /** Whether supply/install options apply on this page. */
  asksScope: boolean;
  /** Whether existing vs new building applies. */
  asksBuildingStatus: boolean;
};

/** Short, accurate service-area line for lead pages. Not statewide. */
export const LEAD_SERVICE_AREA = SERVICE_AREA_REGION;

export const LEAD_SERVICE_AREA_SHORT = SERVICE_AREA_SHORT;

export function estimateHrefForService(slug?: string | null) {
  if (!slug) return ESTIMATE_HREF;
  const params = new URLSearchParams({ service: slug });
  return `/estimate?${params.toString()}#estimate-form`;
}

const SERVICE_ESTIMATE_SLUGS = new Set<string>([
  "metal-roofing",
  "metal-siding",
  "barn-siding",
  "pole-buildings",
  "garages",
  "shingle-roofing",
  "vinyl-siding",
  "fiber-cement-siding",
  "window-replacement",
  "door-replacement",
  "commercial",
  "additions",
]);

/** Header, footer, and mobile estimate links keep the service when the visitor is on that page. */
export function estimateHrefForPath(pathname?: string | null) {
  const slug = pathname?.split("/").filter(Boolean)[0];
  if (slug && SERVICE_ESTIMATE_SLUGS.has(slug) && pathname === `/${slug}`) {
    return estimateHrefForService(slug);
  }
  return ESTIMATE_HREF;
}

export const leadServices: LeadService[] = [
  {
    slug: "metal-roofing",
    path: "/metal-roofing",
    navLabel: "Metal roofing",
    cardTitle: "METAL ROOFING",
    cardCopy: "Exposed-fastener and standing seam metal roofs for homes, garages, barns, and commercial buildings.",
    cardKind: "roof",
    headline: "Metal Roof Installation in Western Pennsylvania and Northeast Ohio",
    heroTitle: "METAL ROOF REPLACEMENT & INSTALLATION.",
    kicker: "METAL ROOFING · WESTERN PENNSYLVANIA & NORTHEAST OHIO",
    heroCopy: "Exposed-fastener metal is the main roof we install. The fasteners stay visible and are color-matched to the roof. Standing seam hides the fasteners.",
    heroKind: "roof",
    metaTitle: "Metal Roofing Installation in Western PA & NE Ohio",
    metaDescription: `Exposed-fastener and standing seam metal roofs for homes across ${LEAD_SERVICE_AREA}. HBG Roofing & Contracting installs the roof. Request a free estimate.`,
    lead: "Metal roofing installed for new construction and roof replacements.",
    body: [
      "HBG Roofing & Contracting installs exposed-fastener and standing seam metal roofs for homes, garages, barns, and commercial buildings.",
      "We source the roofing for the project and install it, including flashing and trim in the written scope.",
    ],
    depth: [
      {
        eyebrow: "HOMES & OUTBUILDINGS",
        title: "Metal roofing for homes, garages & barns.",
        copy: "Installation and replacement with roofing options suited to your building and project.",
      },
      {
        eyebrow: "INSTALLATION",
        title: "Complete metal roofing installation.",
        copy: "We coordinate the roofing materials, trim, and installation needed to complete your project.",
      },
    ],
    photos: [
      {
        src: "/images/metal-roofing-roof.png",
        alt: "Completed corrugated metal roofing on an HBG commercial exterior project",
        caption: "Exposed-fastener metal roof on an HBG commercial building.",
      },
    ],
    related: [
      { label: "Metal siding", href: "/metal-siding" },
      { label: "Barn siding", href: "/barn-siding" },
      { label: "Pole buildings", href: "/pole-buildings" },
      { label: "Garages", href: "/garages" },
    ],
    faqs: [
      {
        question: "Do you replace an existing roof?",
        answer: "Yes. Replacement and new metal roofs are both part of the work.",
      },
      {
        question: "Where do you install metal roofs?",
        answer: `Across ${LEAD_SERVICE_AREA}, including the Pittsburgh area, Cranberry Township, and Butler, Mercer, and Erie counties.`,
      },
    ],
    processTitle: "FROM ESTIMATE TO INSTALLATION.",
    processSteps: [
      ["01", "Tell us about the project", "Share the building type, ZIP code, and what you need."],
      ["02", "Receive an estimate", "We review the details and put the estimate in writing."],
      ["03", "Schedule the installation", "When you are ready, we schedule the crew and materials."],
    ],
    serviceAreaCopy: `Metal roof installation across ${LEAD_SERVICE_AREA}, including Pittsburgh, Cranberry Township, Butler County, Mercer County, and Erie County.`,
    projectTypeLabel: "Metal roofing",
    asksScope: false,
    asksBuildingStatus: true,
  },
  {
    slug: "metal-siding",
    path: "/metal-siding",
    navLabel: "Metal siding",
    cardTitle: "METAL SIDING",
    cardCopy: "Professional metal siding installation for homes, barns, and commercial walls—including board-and-batten.",
    cardKind: "siding",
    headline: "Metal Siding Installation in Western Pennsylvania and Northeast Ohio",
    heroTitle: "METAL SIDING INSTALLATION & REPLACEMENT.",
    kicker: "METAL SIDING · WESTERN PENNSYLVANIA & NORTHEAST OHIO",
    heroCopy: "We install metal siding on homes, barns, and commercial buildings.",
    heroKind: "siding",
    heroContain: true,
    metaTitle: "Metal Siding Installation in Western PA & NE Ohio",
    metaDescription: `Professional metal siding installation for homes, barns, and commercial buildings in ${LEAD_SERVICE_AREA}. Board-and-batten and metal wall systems, installed by HBG Roofing & Contracting.`,
    lead: "Metal siding is an installed wall system, finished at the openings, corners, and trim.",
    body: [
      "HBG Roofing & Contracting specializes in professional metal siding installation, providing a complete solution from material sourcing through installation.",
      "For homes, board-and-batten is a common residential look. For commercial walls, we plan large surfaces for a consistent finish.",
      "Replacing siding on an existing barn is different from building a new pole building. If you need a new structure, see Pole Buildings.",
    ],
    depth: [
      {
        eyebrow: "HOMES",
        title: "Board-and-batten and more.",
        copy: "Vertical metal that still feels like a house—finished at every opening.",
      },
      {
        eyebrow: "REPLACEMENT",
        title: "New siding on what you have.",
        copy: "We replace tired exteriors on existing buildings. New post-frame construction is scoped under Pole Buildings.",
      },
    ],
    photos: [
      {
        src: barnProjectImagesFlat.afterGable.src,
        alt: barnProjectImagesFlat.afterGable.alt,
        position: "center 45%",
        caption: "Completed HBG barn project: black board-and-batten metal siding.",
      },
      {
        src: barnProjectImagesFlat.afterLongWall.src,
        alt: barnProjectImagesFlat.afterLongWall.alt,
        position: "center 40%",
        caption: "Finished long wall on the same barn.",
      },
      {
        src: "/images/metal-exterior-wide.png",
        alt: "Completed HBG commercial building with black vertical metal siding and metal roofing",
        position: "center 55%",
        caption: "Vertical metal siding and an exposed-fastener metal roof on an HBG commercial building.",
      },
    ],
    related: [
      { label: "Barn siding", href: "/barn-siding" },
      { label: "Metal roofing", href: "/metal-roofing" },
      { label: "Pole buildings", href: "/pole-buildings" },
      { label: "Commercial exteriors", href: "/commercial" },
    ],
    faqs: [
      {
        question: "Where do you install metal siding?",
        answer: `Across ${LEAD_SERVICE_AREA}, including the Pittsburgh area, Cranberry Township, and Butler, Mercer, and Erie counties.`,
      },
    ],
    serviceAreaCopy: `Metal siding installation across ${LEAD_SERVICE_AREA}, including Pittsburgh, Cranberry Township, Butler County, Mercer County, and Erie County.`,
    projectTypeLabel: "Metal siding",
    asksScope: true,
    asksBuildingStatus: true,
  },
  {
    slug: "barn-siding",
    path: "/barn-siding",
    navLabel: "Barn siding",
    showOnHome: false,
    cardTitle: "BARN SIDING",
    cardCopy: "Replace and upgrade siding on existing barns—distinct from new pole building construction.",
    cardKind: "siding",
    headline: "Barn Siding Replacement in Western Pennsylvania and Northeast Ohio",
    heroTitle: "BARN SIDING REPLACEMENT & UPGRADES.",
    kicker: "EXISTING BARNS · WESTERN PENNSYLVANIA & NORTHEAST OHIO",
    heroCopy: "Barn siding is work on an existing barn.",
    heroKind: "siding",
    heroContain: true,
    metaTitle: "Barn Siding Replacement in Western PA & NE Ohio",
    metaDescription: `Barn siding replacement for existing barns in ${LEAD_SERVICE_AREA}. Metal exteriors installed by HBG Roofing & Contracting—not a new pole building.`,
    lead: "Barn siding replacement puts a new metal exterior on the barn you already have.",
    body: [
      "We remove or cover tired siding and install metal panels with finished corners, openings, and trim.",
      "This page is for existing barns. If you need a new post-frame building, kits, and construction, use Pole Buildings instead.",
    ],
    depth: [
      {
        eyebrow: "EXISTING BARN",
        title: "Update the exterior.",
        copy: "Siding replacement and upgrades on the structure you already use.",
      },
      {
        eyebrow: "NOT A NEW BUILD",
        title: "New barns are Pole Buildings.",
        copy: "Complete kits and construction for a new building are scoped on our Pole Buildings page.",
      },
    ],
    photos: [
      {
        src: barnProjectImagesFlat.afterGable.src,
        alt: barnProjectImagesFlat.afterGable.alt,
        position: "center 45%",
      },
      {
        src: barnProjectImagesFlat.afterLongWall.src,
        alt: barnProjectImagesFlat.afterLongWall.alt,
        position: "center 40%",
      },
      {
        src: barnProjectImagesFlat.afterHero.src,
        alt: barnProjectImagesFlat.afterHero.alt,
        position: "center 40%",
      },
    ],
    related: [
      { label: "Metal Siding", href: "/metal-siding" },
      { label: "Pole Buildings", href: "/pole-buildings" },
      { label: "Metal Roofing", href: "/metal-roofing" },
      { label: "Barn Project", href: "/projects/black-board-and-batten-barn" },
    ],
    faqs: [],
    projectTypeLabel: "Barn siding",
    asksScope: true,
    asksBuildingStatus: false,
  },
  {
    slug: "pole-buildings",
    path: "/pole-buildings",
    navLabel: "Pole buildings",
    cardTitle: "POLE BUILDINGS",
    cardCopy: "New pole buildings, planned and built for barns, shops, and storage.",
    cardKind: "pole",
    headline: "Pole Building Construction in Western Pennsylvania and Northeast Ohio",
    heroTitle: "POLE BUILDING CONSTRUCTION.",
    kicker: "POLE BUILDINGS · WESTERN PENNSYLVANIA & NORTHEAST OHIO",
    heroCopy: "Pole buildings are new construction for barns, shops, and storage.",
    heroKind: "pole",
    heroContain: true,
    metaTitle: "Pole Building Construction in Western PA & NE Ohio",
    metaDescription: `Pole building construction in ${LEAD_SERVICE_AREA}. HBG Roofing & Contracting plans and builds the structure, including a complete kit when the project uses one.`,
    lead: "We build the pole building. A complete kit is included only as part of that construction.",
    body: [
      "Scope covers the post-frame structure, openings, roof, and exterior finish as written in your estimate. Optional items are only included when they are in that scope—we do not imply every upgrade comes standard.",
      "Barns, shops, storage, and light-commercial layouts are planned around how you use the property.",
      "Siding replacement on an existing barn is a different job—see Barn Siding.",
    ],
    depth: [
      {
        eyebrow: "KITS + CONSTRUCTION",
        title: "Built, not dropped off.",
        copy: "Construction is the service. A complete kit is included only when the estimate says so.",
      },
      {
        eyebrow: "SIZED TO USE",
        title: "Layout that works.",
        copy: "Doors, height, and finish planned around equipment, storage, or shop work.",
      },
    ],
    photos: [
      {
        src: poleBuildingBoardAndBatten.src,
        alt: poleBuildingBoardAndBatten.alt,
        position: "center 55%",
        caption: "HBG pole building with black board-and-batten metal, stone wainscoting, and a garage door.",
      },
    ],
    related: [
      { label: "Garages", href: "/garages" },
      { label: "Barn Siding", href: "/barn-siding" },
      { label: "Metal Roofing", href: "/metal-roofing" },
      { label: "Metal Siding", href: "/metal-siding" },
    ],
    faqs: [],
    projectTypeLabel: "Pole building",
    asksScope: false,
    asksBuildingStatus: false,
  },
  {
    slug: "garages",
    path: "/garages",
    navLabel: "Garages",
    cardTitle: "GARAGES",
    cardCopy: "Detached garage construction sized for vehicles, storage, and shop space.",
    cardKind: "installation",
    headline: "Detached Garage Construction in Western Pennsylvania and Northeast Ohio",
    heroTitle: "DETACHED GARAGE CONSTRUCTION.",
    kicker: "GARAGES · WESTERN PENNSYLVANIA & NORTHEAST OHIO",
    heroCopy: "Detached garages.",
    heroKind: "installation",
    metaTitle: "Detached Garage Construction in Western PA & NE Ohio",
    metaDescription: `Detached garage construction in ${LEAD_SERVICE_AREA}. Sized for parking, storage, and shop use. Request a free estimate from HBG Roofing & Contracting.`,
    lead: "A useful garage starts with how you park, store, and work.",
    body: [
      "We build detached garages, including taller shop-style buildings with wider doors or extra work space.",
      "Exterior finish can include metal roofing or siding when you want a durable look.",
      "Larger post-frame structures and complete kits are listed under Pole Buildings.",
    ],
    depth: [
      {
        eyebrow: "DETACHED",
        title: "Fit the driveway and lot.",
        copy: "Size, doors, and finish planned around how you approach and use the building.",
      },
      {
        eyebrow: "STORAGE & SHOP",
        title: "More than parking.",
        copy: "When the garage doubles as storage or shop space, layout and durability come first.",
      },
    ],
    photos: [],
    related: [
      { label: "Pole Buildings", href: "/pole-buildings" },
      { label: "Metal Roofing", href: "/metal-roofing" },
      { label: "Metal Siding", href: "/metal-siding" },
      { label: "Additions", href: "/additions" },
    ],
    faqs: [
      {
        question: "Where do you build garages?",
        answer: `We serve ${LEAD_SERVICE_AREA}.`,
      },
    ],
    projectTypeLabel: "Garage",
    asksScope: false,
    asksBuildingStatus: true,
  },
  {
    slug: "shingle-roofing",
    path: "/shingle-roofing",
    navLabel: "Shingle roofing",
    showOnHome: false,
    cardTitle: "SHINGLE ROOFING",
    cardCopy: "Asphalt shingle roofing for homes—install and replacement scoped in writing.",
    cardKind: "shingle",
    headline: "Asphalt Shingle Roofing in Western Pennsylvania and Northeast Ohio",
    heroTitle: "ASPHALT SHINGLE ROOFING.",
    kicker: "SHINGLE ROOFING · WESTERN PENNSYLVANIA & NORTHEAST OHIO",
    heroCopy: "We install and replace asphalt shingle roofs on homes across Western Pennsylvania and Northeast Ohio.",
    heroKind: "shingle",
    metaTitle: "Asphalt Shingle Roofing in Western PA & NE Ohio",
    metaDescription: `Asphalt shingle roof installation and replacement for homes in ${LEAD_SERVICE_AREA}. Request a free estimate from HBG Roofing & Contracting.`,
    lead: "Shingle roofing is planned around the existing roof structure, ventilation, and how the roof meets walls and trim.",
    body: [
      "We scope asphalt shingle systems—including underlayment and flashing details—in a written estimate before work starts.",
      "Replacement projects are planned around tear-off needs, decking condition, and weather protection during the job.",
    ],
    depth: [
      {
        eyebrow: "HOMES",
        title: "A clean, durable finish.",
        copy: "Architectural and standard asphalt shingles scoped to match the house and local weather.",
      },
      {
        eyebrow: "REPLACEMENT",
        title: "Clear scope before tear-off.",
        copy: "What comes off, what goes back on, and how edges and penetrations are finished—written up front.",
      },
    ],
    photos: [
      {
        src: "/images/representative/asphalt-shingle-roof.jpg",
        alt: "Asphalt shingle roof on a house, with hips, valleys, and a brick chimney",
        representative: true,
        caption: "Example of an asphalt shingle roof. Photo is for reference.",
        position: "center 40%",
      },
    ],
    related: [
      { label: "Metal Roofing", href: "/metal-roofing" },
      { label: "Window Replacement", href: "/window-replacement" },
      { label: "Vinyl Siding", href: "/vinyl-siding" },
      { label: "Garages", href: "/garages" },
    ],
    faqs: [],
    projectTypeLabel: "Shingle roofing",
    asksScope: true,
    asksBuildingStatus: true,
  },
  {
    slug: "vinyl-siding",
    path: "/vinyl-siding",
    navLabel: "Vinyl siding",
    showOnHome: false,
    cardTitle: "VINYL SIDING",
    cardCopy: "Vinyl siding installation and replacement for homes.",
    cardKind: "vinyl",
    headline: "Vinyl Siding Installation in Western Pennsylvania and Northeast Ohio",
    heroTitle: "VINYL SIDING INSTALLATION & REPLACEMENT.",
    kicker: "VINYL SIDING · WESTERN PENNSYLVANIA & NORTHEAST OHIO",
    heroCopy: "We install and replace vinyl siding on homes.",
    heroKind: "vinyl",
    metaTitle: "Vinyl Siding Installation in Western PA & NE Ohio",
    metaDescription: `Vinyl siding installation and replacement for homes in ${LEAD_SERVICE_AREA}. Request a free estimate from HBG Roofing & Contracting.`,
    lead: "Vinyl siding updates curb appeal with a low-maintenance exterior finish.",
    body: [
      "We plan panels, corners, openings, and trim so the finished wall reads as one job.",
      "Replacement work accounts for existing wraps, trim condition, and how the new siding meets windows and doors.",
    ],
    depth: [
      {
        eyebrow: "INSTALL",
        title: "Finished details matter.",
        copy: "Corners, J-channels, and openings get the same attention as the field panels.",
      },
      {
        eyebrow: "REPLACEMENT",
        title: "Update what you have.",
        copy: "Tired vinyl or damaged walls can be replaced with a clean, consistent exterior.",
      },
    ],
    photos: [
      {
        src: "/images/representative/vinyl-siding.jpg",
        alt: "Representative vinyl siding on a suburban home",
        representative: true,
        caption: REPRESENTATIVE_IMAGE_CAPTION,
        position: "center 45%",
      },
    ],
    related: [
      { label: "Fiber-Cement Siding", href: "/fiber-cement-siding" },
      { label: "Metal Siding", href: "/metal-siding" },
      { label: "Window Replacement", href: "/window-replacement" },
      { label: "Door Replacement", href: "/door-replacement" },
    ],
    faqs: [
      {
        question: "Where do you install vinyl siding?",
        answer: `We serve ${LEAD_SERVICE_AREA}.`,
      },
    ],
    projectTypeLabel: "Vinyl siding",
    asksScope: true,
    asksBuildingStatus: true,
  },
  {
    slug: "fiber-cement-siding",
    path: "/fiber-cement-siding",
    navLabel: "Fiber-cement siding",
    showOnHome: false,
    cardTitle: "FIBER-CEMENT SIDING",
    cardCopy: "Fiber-cement siding for a durable, painted exterior look.",
    cardKind: "fiber",
    headline: "Fiber-Cement Siding Installation in Western Pennsylvania and Northeast Ohio",
    heroTitle: "FIBER-CEMENT SIDING INSTALLATION.",
    kicker: "FIBER-CEMENT · WESTERN PENNSYLVANIA & NORTHEAST OHIO",
    heroCopy: "We install lap and panel fiber-cement siding on homes.",
    heroKind: "fiber",
    metaTitle: "Fiber-Cement Siding in Western PA & NE Ohio",
    metaDescription: `Fiber-cement siding installation for homes in ${LEAD_SERVICE_AREA}. Request a free estimate from HBG Roofing & Contracting.`,
    lead: "Fiber-cement siding gives a crisp, painted exterior with strong weather performance.",
    body: [
      "We scope lap or panel styles, trim packages, and how the siding meets openings.",
      "Installation follows manufacturer guidance for fasteners, clearances, and weather barriers as written in your estimate.",
    ],
    depth: [
      {
        eyebrow: "DURABLE LOOK",
        title: "Painted lines that hold up.",
        copy: "A clean exterior profile with durable boards and finished trim.",
      },
      {
        eyebrow: "DETAILED INSTALL",
        title: "Openings and edges done right.",
        copy: "Windows, doors, and corners are planned so the wall finishes as one system.",
      },
    ],
    photos: [
      {
        src: "/images/representative/fiber-cement-siding.jpg",
        alt: "Representative fiber-cement siding on a craftsman-style home",
        representative: true,
        caption: REPRESENTATIVE_IMAGE_CAPTION,
        position: "center 45%",
      },
    ],
    related: [
      { label: "Vinyl Siding", href: "/vinyl-siding" },
      { label: "Metal Siding", href: "/metal-siding" },
      { label: "Window Replacement", href: "/window-replacement" },
      { label: "Shingle Roofing", href: "/shingle-roofing" },
    ],
    faqs: [
      {
        question: "Where do you install fiber-cement siding?",
        answer: `We serve ${LEAD_SERVICE_AREA}.`,
      },
    ],
    projectTypeLabel: "Fiber-cement siding",
    asksScope: true,
    asksBuildingStatus: true,
  },
  {
    slug: "window-replacement",
    path: "/window-replacement",
    navLabel: "Window replacement",
    showOnHome: false,
    cardTitle: "WINDOW REPLACEMENT",
    cardCopy: "Exterior window replacement for better comfort and curb appeal.",
    cardKind: "windows",
    headline: "Window Replacement in Western Pennsylvania and Northeast Ohio",
    heroTitle: "WINDOW REPLACEMENT.",
    kicker: "WINDOWS · WESTERN PENNSYLVANIA & NORTHEAST OHIO",
    heroCopy: "We replace exterior windows.",
    heroKind: "windows",
    metaTitle: "Window Replacement in Western PA & NE Ohio",
    metaDescription: `Exterior window replacement for homes in ${LEAD_SERVICE_AREA}. Request a free estimate from HBG Roofing & Contracting.`,
    lead: "Window replacement is scoped around sizes, operation, and how each opening finishes against the exterior.",
    body: [
      "We measure openings, confirm styles, and write a clear install scope—including trim and exterior seal details.",
      "Projects can be a few windows or a full-home replacement depending on what you need.",
    ],
    depth: [
      {
        eyebrow: "FIT & FINISH",
        title: "Openings done cleanly.",
        copy: "Frames, exterior seals, and trim planned so each window looks finished from the curb.",
      },
      {
        eyebrow: "COMFORT",
        title: "Better seals, clearer glass.",
        copy: "Replacement windows help with drafts, fogged glass, and tired hardware.",
      },
    ],
    photos: [
      {
        src: "/images/representative/window-replacement.jpg",
        alt: "Representative replacement windows on a home exterior",
        representative: true,
        caption: REPRESENTATIVE_IMAGE_CAPTION,
        position: "center 45%",
      },
    ],
    related: [
      { label: "Door Replacement", href: "/door-replacement" },
      { label: "Vinyl Siding", href: "/vinyl-siding" },
      { label: "Fiber-Cement Siding", href: "/fiber-cement-siding" },
    ],
    faqs: [
      {
        question: "Can you replace windows and doors on the same job?",
        answer: "Yes.",
      },
      {
        question: "Where do you replace windows?",
        answer: `We serve ${LEAD_SERVICE_AREA}.`,
      },
    ],
    projectTypeLabel: "Window replacement",
    asksScope: false,
    asksBuildingStatus: true,
  },
  {
    slug: "door-replacement",
    path: "/door-replacement",
    navLabel: "Exterior doors",
    showOnHome: false,
    cardTitle: "EXTERIOR DOORS",
    cardCopy: "Exterior entry door replacement with clean install and finish details.",
    cardKind: "doors",
    headline: "Exterior Door Replacement in Western Pennsylvania and Northeast Ohio",
    heroTitle: "EXTERIOR DOOR REPLACEMENT.",
    kicker: "EXTERIOR DOORS · WESTERN PENNSYLVANIA & NORTHEAST OHIO",
    heroCopy: "We replace exterior entry doors.",
    heroKind: "doors",
    metaTitle: "Exterior Door Replacement in Western PA & NE Ohio",
    metaDescription: `Exterior entry door replacement for homes in ${LEAD_SERVICE_AREA}. Request a free estimate from HBG Roofing & Contracting.`,
    lead: "A new exterior door should fit the opening, seal well, and finish cleanly against the trim.",
    body: [
      "We scope door style, sidelights when needed, hardware expectations, and exterior finish details.",
      "Install includes careful removal of the existing unit and sealing the new door to the exterior.",
    ],
    depth: [
      {
        eyebrow: "ENTRY",
        title: "Curb appeal that works.",
        copy: "Style and finish chosen to suit the house—not a one-size package.",
      },
      {
        eyebrow: "INSTALL",
        title: "Sealed and square.",
        copy: "Operation, weather seal, and exterior trim are part of a proper replacement.",
      },
    ],
    photos: [
      {
        src: "/images/representative/door-replacement.jpg",
        alt: "Representative exterior entry door on a home porch",
        representative: true,
        caption: REPRESENTATIVE_IMAGE_CAPTION,
        position: "center 45%",
      },
    ],
    related: [
      { label: "Window Replacement", href: "/window-replacement" },
      { label: "Vinyl Siding", href: "/vinyl-siding" },
      { label: "Fiber-Cement Siding", href: "/fiber-cement-siding" },
    ],
    faqs: [
      {
        question: "Where do you replace exterior doors?",
        answer: `We serve ${LEAD_SERVICE_AREA}.`,
      },
    ],
    projectTypeLabel: "Exterior door replacement",
    asksScope: false,
    asksBuildingStatus: true,
  },
];

export function getLeadService(slug: string | null | undefined) {
  if (!slug) return undefined;
  return leadServices.find((service) => service.slug === slug);
}

/** Homepage “What We Build” cards — excludes secondary/Ads-only landings. */
export function homeLeadServices() {
  return leadServices.filter((service) => service.showOnHome !== false);
}

/** Expanded exterior services (not in the primary four homepage cards). */
export function secondaryLeadServices() {
  return leadServices.filter((service) => service.showOnHome === false);
}

export function leadServiceSchema(service: LeadService) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.headline,
    serviceType: service.projectTypeLabel,
    description: service.metaDescription,
    url: absoluteUrl(service.path),
    provider: { "@id": `${SITE_URL}/#business` },
    areaServed: [
      { "@type": "AdministrativeArea", name: "Western Pennsylvania" },
      { "@type": "City", name: "Pittsburgh", containedInPlace: { "@type": "State", name: "Pennsylvania" } },
      { "@type": "City", name: "Cranberry Township", containedInPlace: { "@type": "State", name: "Pennsylvania" } },
      { "@type": "AdministrativeArea", name: "Butler County, Pennsylvania" },
      { "@type": "AdministrativeArea", name: "Mercer County, Pennsylvania" },
      { "@type": "AdministrativeArea", name: "Erie County, Pennsylvania" },
      { "@type": "AdministrativeArea", name: "Northeast Ohio" },
    ],
  };
}

export function faqSchema(faqs: ServiceFaq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}
