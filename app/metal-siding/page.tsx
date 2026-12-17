import Image from "next/image";
import { ServiceLeadPage } from "@/components/service-lead";
import { barnBeforeAfterPrimary } from "@/lib/projects";
import { getLeadService } from "@/lib/services";
import { pageMetadata } from "@/lib/seo";

const service = getLeadService("metal-siding")!;

export const metadata = pageMetadata({
  title: service.metaTitle,
  description: service.metaDescription,
  path: service.path,
});

export default function Page() {
  return (
    <ServiceLeadPage service={service}>
      <div className="ba-pair ba-pair--visible ba-pair--hero" aria-label="Front elevation before and after">
        <figure className="ba-pair__item">
          <div className="ba-pair__frame">
            <Image src={barnBeforeAfterPrimary.before.src} alt={barnBeforeAfterPrimary.before.alt} fill sizes="(max-width: 800px) 100vw, 620px" />
          </div>
          <figcaption>Before</figcaption>
        </figure>
        <figure className="ba-pair__item">
          <div className="ba-pair__frame">
            <Image src={barnBeforeAfterPrimary.after.src} alt={barnBeforeAfterPrimary.after.alt} fill sizes="(max-width: 800px) 100vw, 620px" />
          </div>
          <figcaption>After</figcaption>
        </figure>
      </div>
    </ServiceLeadPage>
  );
}
