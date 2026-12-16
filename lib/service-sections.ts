import type { ServiceSlug } from "@/lib/services";

export type ServicePoint = { title: string; copy: string };

export type ServiceSectionContent = {
  details: ServicePoint[];
  /** Homeowner financing link. Commercial stays off until a program is confirmed. */
  showFinancing?: boolean;
  projectHref?: string;
  projectLabel?: string;
};

const METAL_EXTERIOR = "/projects/complete-metal-exterior-transformation";
const BARN_PROJECT = "/projects/black-board-and-batten-barn";

export const serviceSections: Record<ServiceSlug, ServiceSectionContent> = {
  "metal-roofing": {
    projectHref: METAL_EXTERIOR,
    projectLabel: "See the metal exterior project",
    details: [
      {
        title: "Exposed fastener",
        copy: "The screws stay visible. This is one of the main roofs we install on houses, and we also install it on garages, barns, and commercial buildings.",
      },
      {
        title: "Standing seam",
        copy: "The fasteners are hidden under the seam. It is the cleaner line when that finish fits the roof. The barn project includes a standing seam install.",
      },
      {
        title: "Tear-off and decking",
        copy: "On a replacement, we look at what comes off and what the deck needs. Both are written into the estimate before work starts.",
      },
      {
        title: "We install the roof",
        copy: "HBG sources the materials for the job and installs them. We do not sell roofing for you to install yourself.",
      },
    ],
  },
  "metal-siding": {
    projectHref: BARN_PROJECT,
    projectLabel: "See the barn project",
    details: [
      {
        title: "Profiles",
        copy: "Board-and-batten for homes and barns, and larger panels for commercial and agricultural walls. The profile is written into the estimate.",
      },
      {
        title: "Trim and openings",
        copy: "Windows, doors, and corners are part of the wall, not a separate leftover.",
      },
      {
        title: "Replacement scope",
        copy: "We re-side existing buildings and install metal siding on new work. A new pole building is estimated on its own page. Barn siding is the job when the building is an existing barn.",
      },
      {
        title: "We install the siding",
        copy: "We source the panels for the project and install them. We do not sell metal siding for you to hang yourself.",
      },
    ],
  },
  "barn-siding": {
    projectHref: BARN_PROJECT,
    projectLabel: "See the barn project",
    details: [
      {
        title: "An existing barn",
        copy: "This is siding work on a barn you already have. It is not a new pole building.",
      },
      {
        title: "The finish",
        copy: "The published barn used black board-and-batten metal siding. Other profiles are discussed and written into the estimate.",
      },
      {
        title: "Openings and trim",
        copy: "Doors, windows, and corners stay usable and are finished with the wall.",
      },
      {
        title: "The roof, only if it needs work",
        copy: "Barn roofing is a separate scope. We can estimate it with the walls when both need work.",
      },
    ],
  },
  "pole-buildings": {
    details: [
      {
        title: "New construction",
        copy: "A pole building is a new structure for a barn, shop, or storage. Re-siding an existing barn is barn siding, not this job.",
      },
      {
        title: "Built, not dropped off",
        copy: "We construct the building. A complete kit is included only when the estimate says we are building it. We do not sell a kit for you to assemble.",
      },
      {
        title: "Doors, height, and finish",
        copy: "Openings, wall height, and the exterior finish are planned around how you use the building, then written into the estimate.",
      },
      {
        title: "What is included",
        copy: "Optional items are included only when they are listed. If it is in the building, it is in the estimate.",
      },
    ],
  },
  garages: {
    projectHref: METAL_EXTERIOR,
    projectLabel: "Metal finishes from another HBG job",
    details: [
      {
        title: "Detached",
        copy: "This page is a detached garage on your lot, sized for how you park and approach the building.",
      },
      {
        title: "Bays",
        copy: "Tell us how many vehicles or pieces of equipment the garage needs to hold. That sets the width and the door count.",
      },
      {
        title: "Door height",
        copy: "Door height is worth deciding up front, especially for trucks, a lift, or shop use.",
      },
      {
        title: "A metal finish, when you want it",
        copy: "Metal roofing or metal siding can be part of the garage. We have not published a standalone garage photo. The metal exterior project shows that finish on another building.",
      },
    ],
  },
  "shingle-roofing": {
    details: [
      {
        title: "Shingle options",
        copy: "Architectural and standard asphalt shingles. The product is named in the estimate for the house and the weather.",
      },
      {
        title: "Tear-off",
        copy: "On a replacement, what comes off is written down before the crew starts.",
      },
      {
        title: "Decking",
        copy: "We look at the deck and include the repair it needs in the estimate.",
      },
      {
        title: "Ventilation",
        copy: "Ventilation is part of the roof when the house needs it, and it is listed in the scope.",
      },
      {
        title: "Flashing",
        copy: "Valleys, walls, and pipes are flashed with the roof, not left for a later visit.",
      },
    ],
  },
  "vinyl-siding": {
    details: [
      {
        title: "Profiles",
        copy: "The vinyl profile and color are chosen for the house and named in the estimate.",
      },
      {
        title: "Trim",
        copy: "Corners, channels, and opening trim are installed with the panels.",
      },
      {
        title: "Openings",
        copy: "Windows and doors are finished as part of the wall, including how the new siding meets the trim.",
      },
      {
        title: "Replacement scope",
        copy: "The estimate states whether the old siding comes off or is covered, and what is included at the openings.",
      },
    ],
  },
  "fiber-cement-siding": {
    details: [
      {
        title: "Profiles",
        copy: "Lap siding or a panel style, chosen for the house and named in the estimate.",
      },
      {
        title: "Trim",
        copy: "Corners and opening trim are scoped with the boards.",
      },
      {
        title: "Openings",
        copy: "Windows and doors are planned with the wall so the cuts and clearances are part of the job.",
      },
      {
        title: "Replacement scope",
        copy: "Replacement and new walls are both estimated from the house you have. We install the siding. We do not sell the boards alone.",
      },
    ],
  },
  "window-replacement": {
    details: [
      {
        title: "What gets measured",
        copy: "Each opening is measured before anything is ordered. The estimate lists every window.",
      },
      {
        title: "What is included around the opening",
        copy: "The install includes the exterior seal and the exterior trim so the window is finished from the outside.",
      },
      {
        title: "Operation",
        copy: "Double-hung and other common operations are specified for each opening.",
      },
      {
        title: "Exterior trim",
        copy: "Color and trim are chosen so the window belongs on the house, and they are written into the estimate.",
      },
    ],
  },
  "door-replacement": {
    details: [
      {
        title: "What gets measured",
        copy: "The existing opening is measured so the new door fits. Photos of the current door help.",
      },
      {
        title: "Weather sealing",
        copy: "The new door is set square and sealed against the exterior.",
      },
      {
        title: "Trim",
        copy: "Exterior trim is part of the replacement so the entry meets the wall cleanly.",
      },
      {
        title: "Sidelights",
        copy: "Sidelights are included when the opening and the estimate call for them.",
      },
    ],
  },
};
