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
    projectLabel: "See the metal roof and siding project",
    details: [],
  },
  "metal-siding": {
    projectHref: BARN_PROJECT,
    projectLabel: "See the barn project",
    details: [
      {
        title: "Board-and-batten",
        copy: "For homes and barns.",
      },
      {
        title: "Larger panels",
        copy: "For commercial and agricultural walls.",
      },
    ],
  },
  "barn-siding": {
    projectHref: BARN_PROJECT,
    projectLabel: "See the barn project",
    details: [
      {
        title: "Roof and siding together",
        copy: "The roof can be part of the same job when it needs work too.",
      },
    ],
  },
  "pole-buildings": {
    details: [
      {
        title: "Size and door height",
        copy: "Size and door height depend on what the building has to hold.",
      },
    ],
  },
  garages: {
    details: [
      {
        title: "Vehicles",
        copy: "How many vehicles need to fit.",
      },
      {
        title: "Door height",
        copy: "Whether the door needs extra height for a truck, a lift, or shop use.",
      },
    ],
  },
  "shingle-roofing": {
    details: [],
  },
  "vinyl-siding": {
    details: [],
  },
  "fiber-cement-siding": {
    details: [],
  },
  "window-replacement": {
    details: [],
  },
  "door-replacement": {
    details: [],
  },
};
