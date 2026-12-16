import { ServicePageFrame } from "@/components/service-lead";
import { estimateHrefForService, faqSchema, type ServiceFaq } from "@/lib/services";
import { SITE_URL, absoluteUrl, pageMetadata } from "@/lib/seo";

const TITLE = "Commercial Metal Roofing & Siding in Western PA";
const DESCRIPTION =
  "Commercial metal roofing and siding installation across Western Pennsylvania and Northeast Ohio, including Pittsburgh. HBG Construction installs the exterior.";
const PAGE_PATH = "/commercial";

export const metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PAGE_PATH,
});

const faqs: ServiceFaq[] = [
  {
    question: "Where do you do commercial exterior work?",
    answer:
      "Across Western Pennsylvania and Northeast Ohio, including Pittsburgh, Cranberry Township, and Butler, Mercer, and Erie counties.",
  },
];

const pageUrl = absoluteUrl(PAGE_PATH);

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Commercial Metal Roofing and Siding Installation",
  serviceType: "Commercial metal exterior contracting",
  description: DESCRIPTION,
  url: pageUrl,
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

export default function Page() {
  return (
    <ServicePageFrame
      jsonLd={[serviceSchema, faqSchema(faqs)]}
      breadcrumb={{ name: "Commercial exteriors", path: PAGE_PATH }}
      title="Commercial exteriors"
      copy="Metal roofs and metal walls for commercial buildings. HBG can handle the roof and the siding together."
      estimateHref={estimateHrefForService("commercial")}
      showFinancing={false}
      details={[
        {
          title: "Buildings",
          copy: "Offices, retail, churches, auto shops, mixed-use buildings, warehouses, and light-industrial buildings.",
        },
        {
          title: "Drainage and rooftop equipment",
          copy: "Drainage and the equipment already on the roof.",
        },
      ]}
      photo={{
        src: "/images/metal-exterior-wide.png",
        alt: "Completed HBG commercial building with black vertical metal siding and metal roofing",
        caption: "HBG commercial exterior.",
      }}
      projectHref="/projects/complete-metal-exterior-transformation"
      projectLabel="See the metal exterior project"
      faqs={faqs}
    />
  );
}
