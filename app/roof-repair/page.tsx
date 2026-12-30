import { ServicePageFrame } from "@/components/service-lead";
import { estimateHrefForService, getLeadService } from "@/lib/services";
import { serviceStory } from "@/lib/service-stories";
import { SITE_URL, absoluteUrl, pageMetadata } from "@/lib/seo";

const story = serviceStory("roof-repair")!;
const PAGE_PATH = "/roof-repair";

export const metadata = pageMetadata({
  title: story.title,
  description: story.description,
  path: PAGE_PATH,
});

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: story.title,
  serviceType: "Asphalt shingle roof repair",
  description: story.description,
  url: absoluteUrl(PAGE_PATH),
  provider: { "@id": `${SITE_URL}/#business` },
  areaServed: [
    { "@type": "City", name: "Pittsburgh", containedInPlace: { "@type": "State", name: "Pennsylvania" } },
    { "@type": "City", name: "Cranberry Township", containedInPlace: { "@type": "State", name: "Pennsylvania" } },
  ],
};

export default function Page() {
  return (
    <ServicePageFrame
      jsonLd={[serviceSchema]}
      breadcrumb={{ name: "Roof repair", path: PAGE_PATH }}
      title={story.heading ?? story.title}
      copy={story.intro}
      estimateHref={estimateHrefForService("roof-repair")}
      details={[]}
      photo={getLeadService("shingle-roofing")?.photos[0]}
      links={story.links}
      article={story.sections}
      finalCta
      faqs={story.faqs}
    />
  );
}
