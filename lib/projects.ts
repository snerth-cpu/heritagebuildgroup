export type ProjectImage = {
  src: string;
  alt: string;
  caption?: string;
  feature?: boolean;
};

export type ProjectRecord = {
  slug: string;
  title: string;
  description: string;
  services: { name: string; href: string }[];
  images: string[];
  /** Only town-level locations confirmed by HBG for public use. */
  location?: { name: string; serviceAreaHref: string };
  materials?: string[];
  completedDate?: string;
};

const BARN_ROOT = "/projects/black-board-and-batten-barn";

export const barnProjectImages = {
  before: [
    {
      src: `${BARN_ROOT}/01_BEFORE/before-red-barn-long-wall-ramp.jpg`,
      alt: "Weathered red barn long wall with grassy ramp before metal siding",
      caption: "Long wall before the new siding.",
      feature: true,
    },
    {
      src: `${BARN_ROOT}/01_BEFORE/before-red-barn-corner-doors.jpg`,
      alt: "Weathered red barn corner and sliding doors before metal siding",
      caption: "Corner and doors before the remodel.",
      feature: true,
    },
    {
      src: `${BARN_ROOT}/01_BEFORE/before-red-barn-side-garden.jpg`,
      alt: "Weathered red barn side wall before metal siding",
      caption: "Side elevation before the remodel.",
      feature: true,
    },
    {
      src: `${BARN_ROOT}/01_BEFORE/before-red-barn-corner-angle.jpg`,
      alt: "Red metal barn exterior before the siding renovation",
      caption: "The barn before the new siding went on.",
    },
    {
      src: `${BARN_ROOT}/01_BEFORE/before-red-barn-gable.jpg`,
      alt: "Same barn gable end before black metal siding, with red panels and open framing",
      caption: "Gable end before the black siding.",
    },
    {
      src: `${BARN_ROOT}/01_BEFORE/before-barn-exposed-frame-dusk.jpg`,
      alt: "Barn timber frame exposed at dusk",
      caption: "Open framing late in the day.",
    },
  ] satisfies ProjectImage[],
  during: [
    {
      src: `${BARN_ROOT}/02_PROGRESS/progress-siding-removed-crew.jpg`,
      alt: "Crew working with the barn framing exposed",
      caption: "Framing exposed after the old siding came off",
      feature: true,
    },
    {
      src: `${BARN_ROOT}/02_PROGRESS/progress-gable-siding-install.jpg`,
      alt: "Workers installing black metal siding on the barn gable",
      caption: "Panels going up on the gable.",
    },
    {
      src: `${BARN_ROOT}/02_PROGRESS/progress-side-wall-install.jpg`,
      alt: "Crew installing black metal siding on the barn side wall",
      caption: "Work along the long wall",
      feature: true,
    },
    {
      src: `${BARN_ROOT}/02_PROGRESS/progress-corner-scaffolding.jpg`,
      alt: "Scaffolding along the barn during black metal siding install",
      caption: "Around the corner and openings.",
    },
    {
      src: `${BARN_ROOT}/02_PROGRESS/progress-windows-and-framing.jpg`,
      alt: "Barn with black siding on the gable and framing still open on the side",
      caption: "Windows in, siding still moving.",
    },
  ] satisfies ProjectImage[],
  after: [
    {
      src: `${BARN_ROOT}/03_COMPLETED/completed-black-barn-front-ramp.jpg`,
      alt: "Barn front with black metal siding and an exposed-fastener metal roof after renovation",
      caption: "Front elevation.",
      feature: true,
    },
    {
      src: `${BARN_ROOT}/03_COMPLETED/completed-black-barn-corner-hero.jpg`,
      alt: "Completed barn with black board-and-batten metal siding",
      caption: "Corner.",
      feature: true,
    },
    {
      src: `${BARN_ROOT}/03_COMPLETED/completed-black-barn-gable-field.jpg`,
      alt: "Completed barn gable with charcoal vertical metal siding over a concrete block base",
      caption: "Gable from the field.",
      feature: true,
    },
    {
      src: `${BARN_ROOT}/03_COMPLETED/completed-black-barn-long-wall.jpg`,
      alt: "Completed barn long wall with black board-and-batten metal siding and paired upper windows",
      caption: "Long wall.",
      feature: true,
    },
    {
      src: `${BARN_ROOT}/03_COMPLETED/completed-black-barn-gable.jpg`,
      alt: "Completed barn gable with black vertical metal siding",
      caption: "Gable.",
    },
  ] satisfies ProjectImage[],
};

export const barnProjectImagesFlat = {
  /** Same front elevation with grassy ramp — red wood before / black metal after. */
  beforeFront: barnProjectImages.before[0],
  beforeFrontCorner: barnProjectImages.before[1],
  beforeFrontSide: barnProjectImages.before[2],
  /** Same gable end, before panels came off / after black siding. */
  beforeGable: barnProjectImages.before[4],
  /** Same back corner, framing exposed / finished. */
  beforeCorner: barnProjectImages.before[3],
  afterFront: barnProjectImages.after[0],
  afterHero: barnProjectImages.after[1],
  afterGable: barnProjectImages.after[2],
  afterLongWall: barnProjectImages.after[3],
};

/**
 * Only pair photos of the same wall/angle.
 */
export const barnBeforeAfterPairs = [
  {
    label: "Front of the barn",
    before: barnProjectImagesFlat.beforeFront,
    after: barnProjectImagesFlat.afterFront,
  },
  {
    label: "Gable end",
    before: barnProjectImagesFlat.beforeGable,
    after: barnProjectImagesFlat.afterGable,
  },
  {
    label: "Back corner",
    before: barnProjectImagesFlat.beforeCorner,
    after: barnProjectImagesFlat.afterHero,
  },
] as const;

/** Primary compare used on project + metal siding + homepage (same front angle). */
export const barnBeforeAfterPrimary = barnBeforeAfterPairs[0];

/** Finished front of the same red barn, after black metal siding and wood doors. */
export const blackMetalSidingWoodDoors = {
  src: "/images/black-metal-siding-wood-doors.jpg",
  alt: "The same red barn after black metal siding, with wood doors and a metal roof",
  caption: "The same barn, finished in black metal siding.",
};

export const poleBuildingBoardAndBatten = {
  src: "/images/pole-building-board-and-batten.jpg",
  alt: "Black board-and-batten metal pole building with stone wainscoting and garage door",
};

export const exteriorProjectGallery = {
  before: [
    {
      src: "/images/02_before_front.jpeg",
      alt: "Building exterior before metal roofing and siding renovation",
      feature: true,
    },
    {
      src: "/images/03_before_side_roof.jpeg",
      alt: "Side wall and roof during exterior preparation",
    },
  ] satisfies ProjectImage[],
  during: [
    {
      src: "/images/04_installation_wide_panels.jpeg",
      alt: "Metal siding panels staged during installation",
      feature: true,
    },
    {
      src: "/images/05_installation_close.jpeg",
      alt: "Installation crew working on the metal exterior",
    },
    {
      src: "/images/06_installation_facade.jpeg",
      alt: "Metal siding installation across the building facade",
    },
    {
      src: "/images/07_near_complete_roof_siding.jpeg",
      alt: "Nearly complete metal roofing and siding",
      feature: true,
    },
    {
      src: "/images/metal-roofing-roof.png",
      alt: "Corrugated metal roofing on the building",
      caption: "Roof details.",
    },
  ] satisfies ProjectImage[],
  after: [
    {
      src: "/images/metal-exterior-wide.png",
      alt: "Completed metal roofing and vertical metal siding",
      caption: "Wide view of the roof and walls.",
      feature: true,
    },
    {
      src: "/images/01_finished_exterior_hero.jpeg",
      alt: "Completed long elevation with black metal siding",
      caption: "Long elevation.",
    },
    {
      src: "/images/metal-siding-front.png",
      alt: "Front view of the finished metal siding",
      caption: "Front elevation.",
    },
  ] satisfies ProjectImage[],
};

export const completeExteriorTransformation = {
  slug: "complete-metal-exterior-transformation",
  title: "Commercial metal roof and siding",
  location: { name: "Pittsburgh, PA", serviceAreaHref: "/service-areas/pittsburgh-pa" },
  description:
    "We installed a new metal roof, vertical metal siding, and matching trim on this commercial building in Pittsburgh, PA.",
  services: [
    { name: "Metal roofing", href: "/metal-roofing" },
    { name: "Metal siding", href: "/metal-siding" },
    { name: "Commercial exteriors", href: "/commercial" },
  ],
  images: [
    "metal-exterior-wide.png",
    "02_before_front.jpeg",
    "03_before_side_roof.jpeg",
    "04_installation_wide_panels.jpeg",
    "05_installation_close.jpeg",
    "06_installation_facade.jpeg",
    "07_near_complete_roof_siding.jpeg",
    "01_finished_exterior_hero.jpeg",
    "metal-siding-front.png",
    "metal-roofing-roof.png",
  ],
} satisfies ProjectRecord;

export const blackBoardAndBattenBarn = {
  slug: "black-board-and-batten-barn",
  title: "Black board-and-batten barn",
  location: { name: "Sharon, PA", serviceAreaHref: "/service-areas/mercer-county-pa" },
  description:
    "We installed black board-and-batten metal siding on this existing barn in Sharon, PA.",
  services: [
    { name: "Barn siding", href: "/barn-siding" },
    { name: "Metal siding", href: "/metal-siding" },
    { name: "Metal roofing", href: "/metal-roofing" },
  ],
  images: [
    ...barnProjectImages.after.map((image) => image.src.replace(/^\//, "")),
    ...barnProjectImages.before.map((image) => image.src.replace(/^\//, "")),
    ...barnProjectImages.during.map((image) => image.src.replace(/^\//, "")),
  ],
} satisfies ProjectRecord;

export const areaProjects = [
  { project: completeExteriorTransformation, photo: exteriorProjectGallery.after[0] },
  { project: blackBoardAndBattenBarn, photo: barnBeforeAfterPrimary.after },
];
