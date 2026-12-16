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
    question: "Do you install commercial metal roofing and siding?",
    answer:
      "Yes. HBG Construction installs commercial metal roofing and siding in Pittsburgh and across Western Pennsylvania and Northeast Ohio. We are the installation contractor, from material sourcing through the finished exterior.",
  },
  {
    question: "Do you work on existing buildings and new construction?",
    answer:
      "Yes. We work on occupied and existing buildings as well as new construction, and we coordinate with property teams and general contractors as needed.",
  },
  {
    question: "What kinds of commercial properties do you serve?",
    answer:
      "Office, retail, church, auto, mixed-use, warehouse, industrial, and light-commercial buildings—including older block buildings that need a cleaner exterior.",
  },
  {
    question: "Can the roof and walls be one project?",
    answer:
      "Yes, when that is what the building needs. Roofing, siding, or a full exterior update are each written into the estimate.",
  },
  {
    question: "How do we request a commercial estimate?",
    answer:
      "Request a free estimate and share the property type, location, and whether the work is roofing, siding, or both. The form selects commercial exteriors, and you can change it.",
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
      copy="We install metal roofs and metal walls on commercial buildings. Drainage, rooftop equipment, and access are part of the plan. Roof and wall work can be one project when both need it."
      estimateHref={estimateHrefForService("commercial")}
      showFinancing={false}
      details={[
        {
          title: "Buildings we work on",
          copy: "Office, retail, church, auto, mixed-use, warehouse, industrial, and light-commercial buildings, including older block buildings.",
        },
        {
          title: "Drainage and rooftop equipment",
          copy: "The roof is planned around how water leaves the building and around the equipment already on it.",
        },
        {
          title: "Access",
          copy: "Occupied buildings need a plan for how the crew gets on the roof and walls without guessing on the day of the job.",
        },
        {
          title: "Roof and walls together",
          copy: "When both need work, they are coordinated so the trim and the transitions match. Either scope can also stand alone.",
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
