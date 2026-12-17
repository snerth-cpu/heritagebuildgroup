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
    question: "Can the addition include roofing or siding?",
    answer: "Yes. The roof and the siding can be part of the same job.",
  },
  {
    question: "Where do you build additions?",
    answer:
      "Across Western Pennsylvania and Northeast Ohio, including the Pittsburgh area, Cranberry Township, and Butler, Mercer, and Erie counties.",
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
      copy="Mudrooms, utility rooms, and other rooms added onto a house."
      estimateHref={estimateHrefForService("additions")}
      details={[]}
      faqs={faqs}
    />
  );
}