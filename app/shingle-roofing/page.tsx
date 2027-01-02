import { ServicePageFrame } from "@/components/service-lead";
import { estimateHrefForService, getLeadService } from "@/lib/services";
import { serviceStory } from "@/lib/service-stories";
import { SITE_URL, absoluteUrl, pageMetadata } from "@/lib/seo";

const story = serviceStory("shingle-roofing")!;
const service = getLeadService("shingle-roofing")!;
const PAGE_PATH = "/shingle-roofing";

export const metadata = pageMetadata({
  title: "Shingle Roofing & Roof Replacement in Pittsburgh, PA | HBG",
  description: story.description,
  path: PAGE_PATH,
  absoluteTitle: true,
});

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Shingle Roofing and Roof Replacement",
  serviceType: "Shingle roof replacement",
  description: story.description,
  url: absoluteUrl(PAGE_PATH),
  provider: { "@id": `${SITE_URL}/#business` },
  areaServed: [
    { "@type": "AdministrativeArea", name: "Western Pennsylvania" },
    { "@type": "AdministrativeArea", name: "Allegheny County, Pennsylvania" },
    { "@type": "AdministrativeArea", name: "Butler County, Pennsylvania" },
    { "@type": "City", name: "Pittsburgh", containedInPlace: { "@type": "State", name: "Pennsylvania" } },
    { "@type": "City", name: "Cranberry Township", containedInPlace: { "@type": "State", name: "Pennsylvania" } },
  ],
};

export default function Page() {
  return (
    <ServicePageFrame
      jsonLd={[serviceSchema]}
      breadcrumb={{ name: "Shingle roofing", path: PAGE_PATH }}
      title={story.heading ?? story.title}
      copy={story.intro}
      estimateHref={estimateHrefForService("shingle-roofing")}
      details={[]}
      photo={service.photos[0]}
      links={story.links}
      article={story.sections}
      assurance="PA Registered • Fully Insured • Financing Available • Written Estimates"
      estimateBreaks
      showPhone
      faqHeading="Frequently Asked Questions"
      closingHeading="Request a Free Roof Replacement Estimate"
      closingCopy="Tell us where the house is and what the roof is doing. We will follow up with a written estimate."
      faqs={story.faqs}
    />
  );
}
