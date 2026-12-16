import { ServicePageFrame } from "@/components/service-lead";
import { estimateHrefForService, faqSchema, type ServiceFaq } from "@/lib/services";
import { SITE_URL, absoluteUrl, pageMetadata } from "@/lib/seo";

const TITLE = "Home Additions in Western PA & Northeast Ohio";
const DESCRIPTION =
  "Home and property additions built by HBG Construction across Western Pennsylvania and Northeast Ohio. Planned to meet the building you already have.";
const PAGE_PATH = "/additions";

export const metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PAGE_PATH,
});

const faqs: ServiceFaq[] = [
  {
    question: "What kind of additions do you build?",
    answer:
      "Room and structure additions planned around an existing home or building, including living space and practical spaces such as mudrooms and utility areas.",
  },
  {
    question: "Will the addition match the existing building?",
    answer:
      "That is the point of the scope. Roof, walls, and finish are planned so the addition meets what you already have.",
  },
  {
    question: "Can the addition include new roofing or siding?",
    answer:
      "Yes, when those finishes are part of the project. Metal roofing and metal siding are estimated with the addition when you want them.",
  },
  {
    question: "Where do you build additions?",
    answer:
      "Across Western Pennsylvania and Northeast Ohio, including the Pittsburgh area, Cranberry Township, and Butler, Mercer, and Erie counties.",
  },
  {
    question: "How do I request an addition estimate?",
    answer:
      "Request a free estimate. The form selects additions, and you can change it. Share how you want to use the space and the project ZIP code.",
  },
];

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Home and Property Additions",
  serviceType: "Addition construction",
  description: DESCRIPTION,
  url: absoluteUrl(PAGE_PATH),
  provider: { "@id": `${SITE_URL}/#business` },
  areaServed: [
    { "@type": "AdministrativeArea", name: "Western Pennsylvania" },
    { "@type": "AdministrativeArea", name: "Northeast Ohio" },
    { "@type": "City", name: "Pittsburgh", containedInPlace: { "@type": "State", name: "Pennsylvania" } },
  ],
};

export default function Page() {
  return (
    <ServicePageFrame
      jsonLd={[serviceSchema, faqSchema(faqs)]}
      breadcrumb={{ name: "Additions", path: PAGE_PATH }}
      title="Additions"
      copy="An addition ties into a building you already have. The roof and the exterior finish are included when they are part of the scope."
      estimateHref={estimateHrefForService("additions")}
      details={[
        {
          title: "Tied to the existing structure",
          copy: "The new space has to meet the roof, the walls, and the way you enter the building you already have.",
        },
        {
          title: "Roof and exterior finishes",
          copy: "When the addition needs a roof or siding, those finishes are written into the same estimate. A separate garage is its own job.",
        },
        {
          title: "How you will use it",
          copy: "Living space, a mudroom, or a utility room starts with the use and the ZIP code.",
        },
      ]}
      projectHref="/projects/complete-metal-exterior-transformation"
      projectLabel="Metal finishes from another HBG job"
      faqs={faqs}
    />
  );
}