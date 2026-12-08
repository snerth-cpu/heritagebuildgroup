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
      breadcrumb={{ name: "Commercial", path: PAGE_PATH }}
      kicker="COMMERCIAL · WESTERN PENNSYLVANIA & NORTHEAST OHIO"
      title="COMMERCIAL METAL ROOFING AND SIDING."
      copy="HBG installs commercial metal roofing, siding, and full exterior updates for existing buildings and new construction across Western Pennsylvania and Northeast Ohio."
      kind="commercial"
      estimateHref={estimateHrefForService("commercial")}
      benefitsTitle="AN EXTERIOR THAT LOOKS FINISHED AND STAYS USEFUL."
      benefitsIntro="Commercial metal work is planned around the building you operate—drainage, openings, and how the property is used day to day."
      benefits={[
        {
          title: "Walls with a consistent finish",
          copy: "Vertical metal panels, openings, corners, and trim are installed so the elevation reads as one surface.",
        },
        {
          title: "Roofs planned for the building",
          copy: "Exposed-fastener and standing seam metal roofs are scoped around drainage, rooftop equipment, and where the roof meets the walls.",
        },
        {
          title: "Older buildings, updated",
          copy: "Solid block buildings and shops can take a cleaner metal exterior without being treated like a new build.",
        },
        {
          title: "One contractor",
          copy: "HBG sources the materials for the project and installs them. We do not sell commercial panels or roofing without installation.",
        },
      ]}
      optionsTitle="COMMERCIAL SCOPES WE INSTALL."
      optionsIntro="Each scope is written before work starts. Nothing is assumed to be included."
      options={[
        {
          title: "Commercial metal siding",
          copy: "Wall systems for offices, retail, churches, shops, warehouses, and light-industrial buildings.",
        },
        {
          title: "Commercial metal roofing",
          copy: "Metal roofs for the same range of properties, including replacements on existing buildings.",
        },
        {
          title: "Roof and walls together",
          copy: "A full exterior when both need work, coordinated so the trim and transitions match.",
        },
        {
          title: "New construction",
          copy: "Metal exteriors on new commercial buildings, coordinated with the property team when needed.",
        },
      ]}
      workKicker="COMPLETED WORK"
      workTitle="A COMMERCIAL EXTERIOR WE INSTALLED."
      workIntro="These photos are from one documented HBG exterior renovation: the building before the work, the finished metal walls, and the metal roof."
      photos={[
        {
          src: "/images/02_before_front.jpeg",
          alt: "Commercial building exterior before HBG metal roofing and siding renovation",
          caption: "Existing conditions before the metal exterior.",
        },
        {
          src: "/images/01_finished_exterior_hero.jpeg",
          alt: "Completed commercial elevation with black vertical metal siding by HBG Construction",
          caption: "Finished metal siding on the same project.",
        },
        {
          src: "/images/metal-roofing-roof.png",
          alt: "Completed metal roofing on an HBG commercial exterior project",
          caption: "Metal roof installed with the wall renovation.",
        },
      ]}
      whyIntro="Commercial work still comes down to craftsmanship and a clear scope. Experienced Amish craftsmanship is part of the crew. Professional project management keeps the property owner informed from the estimate to the last piece of trim."
      processTitle="HOW A COMMERCIAL EXTERIOR IS INSTALLED."
      processSteps={[
        ["01", "Review the property", "Share the building type, location, and whether you need roofing, siding, or both."],
        ["02", "Written estimate", "The system, the scope, and the price are written before work is scheduled."],
        ["03", "Install", "The crew installs the roof, walls, or both, including the trim in the estimate."],
        ["04", "Walk the exterior", "We review the finished work before the project is closed."],
      ]}
      financingContext="commercial exterior work"
      areaHeading="Commercial service area"
      areaCopy="Commercial metal roofing and siding across Western Pennsylvania and Northeast Ohio, including Pittsburgh, Cranberry Township, Butler County, Mercer County, and Erie County."
      faqs={faqs}
      related={[
        { label: "Metal Roofing", href: "/metal-roofing" },
        { label: "Metal Siding", href: "/metal-siding" },
        { label: "Pole Buildings", href: "/pole-buildings" },
        { label: "Projects", href: "/projects" },
      ]}
      ctaTitle="REQUEST A FREE ESTIMATE."
      ctaCopy="Tell us the property, the ZIP code, and whether the work is the roof, the walls, or both."
    />
  );
}
