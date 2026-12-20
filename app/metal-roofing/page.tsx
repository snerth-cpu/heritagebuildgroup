import Image from "next/image";
import Link from "next/link";
import { ServiceLeadPage } from "@/components/service-lead";
import { ExposedFastenerShort } from "@/components/youtube-short";
import { barnBeforeAfterPrimary } from "@/lib/projects";
import { REPRESENTATIVE_IMAGE_CAPTION, getLeadService } from "@/lib/services";
import { serviceStory } from "@/lib/service-stories";
import { pageMetadata } from "@/lib/seo";

const service = getLeadService("metal-roofing")!;

const story = serviceStory("metal-roofing")!;

export const metadata = pageMetadata({
  title: story.title,
  description: story.description,
  path: service.path,
});

export default function Page() {
  return (
    <ServiceLeadPage
      service={service}
      assurance="PA Registered • Fully Insured • Financing Available • Written Estimates"
      estimateBreaks
      afterFirstSection={<ExposedFastenerShort />}
      trailing={
        <>
          <section className="service-photo wrap" aria-label="Barn metal roof">
            <figure className="asset-panel wide-visual service-photo__frame asset-panel--contain">
              <Image
                className="asset-panel__photo"
                src={barnBeforeAfterPrimary.after.src}
                alt={barnBeforeAfterPrimary.after.alt}
                width={2400}
                height={2012}
                sizes="(max-width: 800px) 100vw, 80vw"
              />
              <figcaption className="asset-panel__caption">Exposed-fastener metal roof on an HBG barn.</figcaption>
            </figure>
            <p className="service-photo__note">
              <Link href="/projects/black-board-and-batten-barn">See the barn project</Link>
            </p>
          </section>
          <section className="service-block wrap" aria-labelledby="standing-seam">
            <h2 id="standing-seam" className="plain-title">
              Standing seam
            </h2>
            <figure className="asset-panel wide-visual service-photo__frame asset-panel--contain asset-panel--representative">
              <Image
                className="asset-panel__photo"
                src="/images/standing-seam-roof.jpg"
                alt="Close view of a dark standing seam metal roof"
                width={1024}
                height={768}
                sizes="(max-width: 800px) 100vw, 80vw"
              />
              <figcaption className="asset-panel__caption">{REPRESENTATIVE_IMAGE_CAPTION}</figcaption>
            </figure>
          </section>
        </>
      }
    >
      <figure className="asset-panel wide-visual service-photo__frame">
        <Image
          src="/images/metal-roofing-roof.png"
          alt="Completed corrugated metal roofing on an HBG commercial exterior project"
          fill
          priority
          sizes="(max-width: 800px) 100vw, 80vw"
          style={{ objectFit: "cover", objectPosition: "center" }}
        />
        <figcaption className="asset-panel__caption">Exposed-fastener metal roof on an HBG commercial building.</figcaption>
      </figure>
      <p className="service-photo__note">
        <Link href="/projects/complete-metal-exterior-transformation">See the metal roof and siding project</Link>
      </p>
    </ServiceLeadPage>
  );
}
