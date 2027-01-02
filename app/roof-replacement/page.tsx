import Image from "next/image";
import Link from "next/link";
import { ServicePageFrame } from "@/components/service-lead";
import { estimateHrefForService, getLeadService } from "@/lib/services";
import { serviceStory } from "@/lib/service-stories";
import { SITE_URL, absoluteUrl, pageMetadata } from "@/lib/seo";

const story = serviceStory("roof-replacement")!;
const shinglePhoto = getLeadService("shingle-roofing")?.photos[0];
const PAGE_PATH = "/roof-replacement";

export const metadata = pageMetadata({
  title: "Roof Replacement Pittsburgh, PA | Free Estimates | HBG",
  description: story.description,
  path: PAGE_PATH,
  absoluteTitle: true,
});

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Roof Replacement",
  serviceType: "Roof replacement",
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
      breadcrumb={{ name: "Roof replacement", path: PAGE_PATH }}
      title={story.heading ?? story.title}
      copy={story.intro}
      estimateHref={estimateHrefForService("roof-replacement")}
      details={[]}
      links={story.links}
      article={story.sections}
      assurance="PA Registered • Fully Insured • Financing Available • Written Estimates"
      estimateBreaks
      showPhone
      faqHeading="Frequently Asked Questions"
      closingHeading="Request a Free Roof Replacement Estimate"
      closingCopy="Tell us where the building is and whether you are considering shingles, metal, or still deciding. We will follow up with a written estimate."
      faqs={story.faqs}
    >
      <figure className="asset-panel wide-visual service-photo__frame asset-panel--contain">
        <Image
          className="asset-panel__photo"
          src="/images/metal-roofing-roof.png"
          alt="Completed corrugated metal roofing on an HBG commercial exterior project"
          width={1024}
          height={768}
          sizes="(max-width: 800px) 100vw, 80vw"
        />
        <figcaption className="asset-panel__caption">Exposed-fastener metal roof on an HBG commercial building.</figcaption>
      </figure>
      <p className="service-photo__note">
        <Link href="/projects/complete-metal-exterior-transformation">See the metal roof and siding project</Link>
      </p>
      {shinglePhoto ? (
        <figure
          className={`asset-panel wide-visual service-photo__frame${
            shinglePhoto.representative ? " asset-panel--representative" : ""
          }`}
        >
          <Image
            src={shinglePhoto.src}
            alt={shinglePhoto.alt}
            fill
            sizes="(max-width: 800px) 100vw, 80vw"
            style={{ objectFit: "cover", objectPosition: shinglePhoto.position || "center" }}
          />
          <figcaption className="asset-panel__caption">
            {shinglePhoto.caption || "Representative image — not an HBG project"}
          </figcaption>
        </figure>
      ) : null}
    </ServicePageFrame>
  );
}
