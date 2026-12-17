import Image from "next/image";
import { ServiceLeadPage } from "@/components/service-lead";
import { REPRESENTATIVE_IMAGE_CAPTION, getLeadService } from "@/lib/services";
import { pageMetadata } from "@/lib/seo";

const service = getLeadService("metal-roofing")!;

export const metadata = pageMetadata({
  title: service.metaTitle,
  description: service.metaDescription,
  path: service.path,
});

export default function Page() {
  return (
    <ServiceLeadPage
      service={service}
      trailing={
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
      }
    />
  );
}
