import { ServicePageFrame } from "@/components/service-lead";
import { estimateHrefForService } from "@/lib/services";
import { serviceStory } from "@/lib/service-stories";
import { SITE_URL, absoluteUrl, pageMetadata } from "@/lib/seo";

const story = serviceStory("commercial")!;
const PAGE_PATH = "/commercial";

export const metadata = pageMetadata({
  title: story.title,
  description: story.description,
  path: PAGE_PATH,
});

const pageUrl = absoluteUrl(PAGE_PATH);

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: story.title,
  serviceType: "Commercial metal exterior contracting",
  description: story.description,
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
      jsonLd={[serviceSchema]}
      breadcrumb={{ name: "Commercial exteriors", path: PAGE_PATH }}
      title={story.heading ?? story.title}
      copy={story.intro}
      estimateHref={estimateHrefForService("commercial")}
      closingEstimateLabel="Request a project estimate"
      details={[]}
      photo={{
        src: "/images/metal-exterior-wide.png",
        alt: "Completed HBG commercial building with black vertical metal siding and metal roofing",
        caption: "Vertical metal siding and an exposed-fastener metal roof on an HBG commercial building.",
      }}
      links={story.links}
      article={story.sections}
      faqs={story.faqs}
    />
  );
}
