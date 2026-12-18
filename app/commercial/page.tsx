import Image from "next/image";
import Link from "next/link";
import { ServicePageFrame } from "@/components/service-lead";
import { estimateHrefForService, faqSchema } from "@/lib/services";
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
      jsonLd={[serviceSchema, faqSchema(story.faqs)]}
      breadcrumb={{ name: "Commercial exteriors", path: PAGE_PATH }}
      title={story.title}
      copy={story.intro}
      estimateHref={estimateHrefForService("commercial")}
      showFinancing={false}
      details={[]}
      beforePhoto={
        <section className="job-feature wrap">
          <div className="job-feature__copy">
            <h2 className="plain-title">Commercial siding replacement</h2>
            <p>
              We replace siding on shops, warehouses, and other commercial buildings. We also install metal
              siding on existing block buildings.
            </p>
            <p>
              <Link href="/projects/complete-metal-exterior-transformation">See the before and after</Link>
            </p>
          </div>
          <figure className="asset-panel wide-visual">
            <Image
              src="/images/metal-exterior-wide.png"
              alt="Completed HBG commercial building with black vertical metal siding and metal roofing"
              fill
              sizes="(max-width: 900px) 100vw, 56vw"
              style={{ objectFit: "cover", objectPosition: "center" }}
            />
            <figcaption className="asset-panel__caption">
              Vertical metal siding and an exposed-fastener metal roof on an HBG commercial building.
            </figcaption>
          </figure>
        </section>
      }
      projectHref="/projects/complete-metal-exterior-transformation"
      projectLabel="See the metal exterior project"
      article={story.sections}
      faqs={story.faqs}
    />
  );
}
