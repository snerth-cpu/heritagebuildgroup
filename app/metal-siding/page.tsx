import Image from "next/image";
import { ServiceLeadPage } from "@/components/service-lead";
import { barnBeforeAfterPrimary, blackMetalSidingWoodDoors } from "@/lib/projects";
import { getLeadService } from "@/lib/services";
import { serviceStory } from "@/lib/service-stories";
import { pageMetadata } from "@/lib/seo";

const service = getLeadService("metal-siding")!;
const story = serviceStory("metal-siding")!;

export const metadata = pageMetadata({
  title: story.title,
  description: story.description,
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
      <figure className="asset-panel wide-visual service-photo__frame">
        <Image
          src={blackMetalSidingWoodDoors.src}
          alt={blackMetalSidingWoodDoors.alt}
          fill
          sizes="(max-width: 800px) 100vw, 80vw"
          style={{ objectFit: "cover", objectPosition: "center" }}
        />
        <figcaption className="asset-panel__caption">{blackMetalSidingWoodDoors.caption}</figcaption>
      </figure>
    </ServiceLeadPage>
  );
}
