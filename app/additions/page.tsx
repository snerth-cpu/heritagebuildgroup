import { ServicePageFrame } from "@/components/service-lead";
import { estimateHrefForService } from "@/lib/services";
import { serviceStory } from "@/lib/service-stories";
import { SITE_URL, absoluteUrl, pageMetadata } from "@/lib/seo";

const story = serviceStory("additions")!;
const PAGE_PATH = "/additions";

export const metadata = pageMetadata({
  title: story.title,
  description: story.description,
  path: PAGE_PATH,
});

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: story.title,
  serviceType: "Addition construction",
  description: story.description,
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
      jsonLd={[serviceSchema]}
      breadcrumb={{ name: "Additions", path: PAGE_PATH }}
      title={story.heading ?? story.title}
      copy={story.intro}
      estimateHref={estimateHrefForService("additions")}
      details={[]}
      links={story.links}
      article={story.sections}
      faqs={story.faqs}
    />
  );
}