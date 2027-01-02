export const PROJECT_TYPES = [
  "metal_roofing",
  "metal_siding",
  "board_and_batten",
  "pole_building",
  "garage",
  "pole_buildings_garages",
  "shingle_roofing",
  "roof_replacement",
  "roof_repair",
  "vinyl_siding",
  "fiber_cement_siding",
  "gutters",
  "window_replacement",
  "door_replacement",
  "garage_door",
  "window_door_replacement",
  "decks",
  "additions_renovations",
  "commercial",
  "other",
] as const;

export type ProjectType = (typeof PROJECT_TYPES)[number];

export type LeadAttribution = {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  gclid?: string;
  gbraid?: string;
  wbraid?: string;
  landing_path?: string;
  service_slug?: string;
  /** Content page that led to the estimate form, such as /metal-roofing. */
  source_page?: string;
};

export type LeadPhoto = {
  key: string;
  filename: string;
  contentType: string;
  size: number;
  /** Distinguishes job photos from blueprint PDFs. Older leads omit this. */
  kind?: "photo" | "blueprint";
};

export type LeadRecord = {
  id: string;
  createdAt: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  unit?: string;
  city?: string;
  state?: string;
  zip: string;
  projectType: ProjectType;
  /** Optional customer timeline. Absent on leads saved before this field existed. */
  timeline?: string;
  description: string;
  /** True when the customer asked to hear about financing. Absent means they did not. */
  financingInterest?: boolean;
  consent: true;
  attribution: LeadAttribution;
  photos: LeadPhoto[];
  /** Staff notify (scott@) status. */
  emailStatus: "sent" | "skipped" | "failed";
  emailError?: string;
  /** Customer confirmation email status. */
  customerEmailStatus?: "sent" | "skipped" | "failed";
  customerEmailError?: string;
  userAgent?: string;
  /** Truncated / hashed client hint for rate-limit diagnostics only — not PII. */
  clientKey?: string;
};

export type EstimateFieldErrors = Partial<
  Record<
    | "name"
    | "phone"
    | "email"
    | "address"
    | "unit"
    | "city"
    | "state"
    | "zip"
    | "projectType"
    | "timeline"
    | "description"
    | "photos"
    | "blueprints"
    | "consent"
    | "form"
    | "detail",
    string
  >
>;

/** Labels aligned with site service names. Legacy keys retained for saved leads. */
export const PROJECT_TYPE_LABELS: Record<ProjectType, string> = {
  metal_roofing: "Metal roofing",
  shingle_roofing: "Shingle roofing",
  roof_replacement: "Roof replacement",
  roof_repair: "Shingle roof repair",
  metal_siding: "Metal siding",
  vinyl_siding: "Vinyl siding",
  fiber_cement_siding: "Fiber-cement siding",
  gutters: "Gutters",
  window_replacement: "Window replacement",
  door_replacement: "Exterior door replacement",
  garage_door: "Garage door installation / replacement",
  pole_building: "Pole building",
  garage: "Garage",
  pole_buildings_garages: "Pole buildings & garages",
  board_and_batten: "Barn siding",
  window_door_replacement: "Windows & doors",
  decks: "Decks",
  additions_renovations: "Additions",
  commercial: "Commercial exteriors",
  other: "Other",
};

/** Optional timeline choices. Values are stored; labels are what customers see. */
export const TIMELINE_OPTIONS = [
  { value: "ready", label: "Ready to start" },
  { value: "30_days", label: "Within 30 days" },
  { value: "1_3_months", label: "1–3 months" },
  { value: "3_6_months", label: "3–6 months" },
  { value: "planning", label: "Planning / researching" },
] as const;

export type TimelineValue = (typeof TIMELINE_OPTIONS)[number]["value"];

export function timelineLabel(value?: string) {
  return TIMELINE_OPTIONS.find((option) => option.value === value)?.label;
}

/** Grouped options for the estimate dropdown. Legacy types stay valid for stored leads. */
export const ESTIMATE_FORM_GROUPS: { label: string; types: ProjectType[] }[] = [
  { label: "Roofing", types: ["metal_roofing", "shingle_roofing", "roof_replacement", "roof_repair"] },
  { label: "Siding", types: ["metal_siding", "vinyl_siding", "fiber_cement_siding"] },
  {
    label: "Gutters, windows & doors",
    types: ["gutters", "window_replacement", "door_replacement"],
  },
  { label: "Buildings & garages", types: ["pole_building", "board_and_batten", "garage"] },
  { label: "Other", types: ["additions_renovations", "commercial", "other"] },
];

export const ESTIMATE_FORM_PROJECT_TYPES: ProjectType[] = ESTIMATE_FORM_GROUPS.flatMap(
  (group) => group.types,
);

/** Map site service slugs → form project type. */
const RETIRED_ESTIMATE_SLUGS = new Set([
  "garage-door",
  "garage-doors",
  "garage_door",
  "garage-door-installation",
  "garage-door-replacement",
]);

export function projectTypeFromServiceSlug(slug?: string | null): ProjectType | undefined {
  if (!slug || RETIRED_ESTIMATE_SLUGS.has(slug.trim().toLowerCase())) return undefined;
  switch (slug) {
    case "metal-roofing":
      return "metal_roofing";
    case "metal-siding":
      return "metal_siding";
    case "barn-siding":
      return "board_and_batten";
    case "pole-buildings":
      return "pole_building";
    case "garages":
      return "garage";
    case "shingle-roofing":
      return "shingle_roofing";
    case "roof-replacement":
      return "roof_replacement";
    case "roof-repair":
      return "roof_repair";
    case "vinyl-siding":
      return "vinyl_siding";
    case "fiber-cement-siding":
      return "fiber_cement_siding";
    case "gutters":
      return "gutters";
    case "window-replacement":
      return "window_replacement";
    case "door-replacement":
      return "door_replacement";
    case "additions":
      return "additions_renovations";
    case "commercial":
      return "commercial";
    default:
      return undefined;
  }
}
