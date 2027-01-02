/**
 * Primary exterior service taxonomy for homepage + navigation.
 * Existing HBG project photography stays on its current pages/sections;
 * representative imagery is only used where noted.
 */

export type ServiceNavItem = {
  label: string;
  href: string;
  /** AssetPanel kind for homepage category grids */
  imageKind: string;
  /** False = representative imagery; must be labeled in UI */
  realProjectPhoto: boolean;
  contain?: boolean;
};

export type ServiceCategory = {
  id: "roofing" | "siding" | "windows-doors" | "buildings-garages" | "more";
  title: string;
  eyebrow: string;
  summary: string;
  items: ServiceNavItem[];
};

export const serviceCategories: ServiceCategory[] = [
  {
    id: "roofing",
    title: "Roofing",
    eyebrow: "ROOFING",
    summary: "Metal and shingle roofing for homes and outbuildings.",
    items: [
      {
        label: "Metal roofing",
        href: "/metal-roofing",
        imageKind: "roof",
        realProjectPhoto: true,
      },
      {
        label: "Shingle roofing",
        href: "/shingle-roofing",
        imageKind: "shingle",
        realProjectPhoto: false,
      },
      {
        label: "Roof replacement",
        href: "/roof-replacement",
        imageKind: "shingle",
        realProjectPhoto: false,
      },
      {
        label: "Shingle roof repair",
        href: "/roof-repair",
        imageKind: "shingle",
        realProjectPhoto: false,
      },
    ],
  },
  {
    id: "siding",
    title: "Siding",
    eyebrow: "SIDING",
    summary: "Metal, vinyl, and fiber-cement exteriors—install and replacement.",
    items: [
      {
        label: "Metal siding",
        href: "/metal-siding",
        imageKind: "siding",
        realProjectPhoto: true,
        contain: true,
      },
      {
        label: "Vinyl siding",
        href: "/vinyl-siding",
        imageKind: "vinyl",
        realProjectPhoto: false,
      },
      {
        label: "Fiber-cement siding",
        href: "/fiber-cement-siding",
        imageKind: "fiber",
        realProjectPhoto: false,
      },
    ],
  },
  {
    id: "windows-doors",
    title: "Windows & doors",
    eyebrow: "WINDOWS & DOORS",
    summary: "Window and exterior door installation and replacement.",
    items: [
      {
        label: "Window replacement",
        href: "/window-replacement",
        imageKind: "windows",
        realProjectPhoto: false,
      },
      {
        label: "Exterior doors",
        href: "/door-replacement",
        imageKind: "doors",
        realProjectPhoto: false,
      },
    ],
  },
  {
    id: "buildings-garages",
    title: "Buildings & garages",
    eyebrow: "BUILDINGS & GARAGES",
    summary: "Pole buildings, barns, and detached garage construction.",
    items: [
      {
        label: "Pole buildings",
        href: "/pole-buildings",
        imageKind: "pole",
        realProjectPhoto: true,
        contain: true,
      },
      {
        label: "Barn siding",
        href: "/barn-siding",
        imageKind: "siding",
        realProjectPhoto: true,
        contain: true,
      },
      {
        label: "Garages",
        href: "/garages",
        imageKind: "installation",
        realProjectPhoto: true,
      },
    ],
  },
  {
    id: "more",
    title: "Additions & commercial",
    eyebrow: "ADDITIONS & COMMERCIAL",
    summary: "Additions tied to an existing building, and commercial exterior work.",
    items: [
      {
        label: "Additions",
        href: "/additions",
        imageKind: "teamwork",
        realProjectPhoto: false,
      },
      {
        label: "Commercial exteriors",
        href: "/commercial",
        imageKind: "commercial",
        realProjectPhoto: true,
      },
    ],
  },
];

/** Flat list for sitemap / footer (deduped by href). */
export function uniqueCategoryLinks() {
  const seen = new Set<string>();
  const links: { label: string; href: string }[] = [];
  for (const category of serviceCategories) {
    for (const item of category.items) {
      if (seen.has(item.href)) continue;
      seen.add(item.href);
      links.push({ label: item.label, href: item.href });
    }
  }
  return links;
}
