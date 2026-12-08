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
      kicker="ADDITIONS · WESTERN PENNSYLVANIA & NORTHEAST OHIO"
      title="ADDITIONS THAT FIT WHAT YOU ALREADY HAVE."
      copy="HBG plans and builds room and structure additions around the existing home or building, then finishes the connection as one project."
      kind="teamwork"
      estimateHref={estimateHrefForService("additions")}
      benefitsTitle="MORE SPACE, TIED TO THE BUILDING YOU HAVE."
      benefitsIntro="An addition has to meet the existing roof, walls, and finish. The use of the new space comes first."
      benefits={[
        {
          title: "Planned around use",
          copy: "Living space, a mudroom, or a utility addition starts with how you will use it and how you enter it.",
        },
        {
          title: "Connected, not stuck on",
          copy: "Roof, walls, and exterior finish are scoped so the new work belongs with the original building.",
        },
        {
          title: "Finishes in the same estimate",
          copy: "When the addition needs roofing or siding, those are planned with the structure instead of left for later.",
        },
        {
          title: "A written scope",
          copy: "What is built, and what is not, is in the estimate before construction starts.",
        },
      ]}
      optionsTitle="ADDITION OPTIONS WE BUILD."
      optionsIntro="These are construction scopes, not materials sold for someone else to assemble."
      options={[
        {
          title: "Living space",
          copy: "Room additions planned around access, light, and a finished look that suits the house.",
        },
        {
          title: "Utility and work space",
          copy: "Mudrooms, utility rooms, and other practical square footage.",
        },
        {
          title: "Roof and wall finishes",
          copy: "Metal roofing, metal siding, or other exterior finishes when they are part of the addition.",
        },
        {
          title: "Tied to related buildings",
          copy: "A garage or other outbuilding is its own service when you need a separate structure instead of an addition.",
        },
      ]}
      workKicker="ON THE JOB"
      workTitle="THE CREW STANDARD."
      workIntro="HBG has not published a standalone addition project. The photo below is an HBG crew on a metal exterior installation, shown so the standard of work is visible. It is not an addition."
      photos={[
        {
          src: "/images/05_installation_close.jpeg",
          alt: "HBG installation crew working on a metal exterior",
          caption: "HBG crew on a metal exterior project. Not a documented addition.",
        },
      ]}
      whyIntro="Additions are judged by the connection: the roof line, the wall, and the finish. Experienced Amish craftsmanship supports that work. You still get project management, a written estimate, and one point of contact."
      processTitle="HOW AN ADDITION IS BUILT."
      processSteps={[
        ["01", "Define the space", "Tell us how you will use the addition, and the ZIP code."],
        ["02", "Written estimate", "Size, connection to the existing building, and finishes are priced in writing."],
        ["03", "Build", "We construct the addition in that scope."],
        ["04", "Finish the connection", "Roof, walls, and exterior details are completed so it reads as one building."],
      ]}
      financingContext="an addition"
      areaHeading="Addition service area"
      areaCopy="Additions across Western Pennsylvania and Northeast Ohio, including Pittsburgh, Cranberry Township, Butler County, Mercer County, and Erie County."
      faqs={faqs}
      related={[
        { label: "Metal Roofing", href: "/metal-roofing" },
        { label: "Metal Siding", href: "/metal-siding" },
        { label: "Garages", href: "/garages" },
        { label: "Projects", href: "/projects" },
      ]}
      ctaTitle="REQUEST A FREE ESTIMATE."
      ctaCopy="Tell us how you want to use the new space and where the property is."
    />
  );
}