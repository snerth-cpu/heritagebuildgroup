import { ServiceLeadPage } from "@/components/service-lead";
import { getLeadService } from "@/lib/services";
import { serviceStory } from "@/lib/service-stories";
import { pageMetadata } from "@/lib/seo";

const service = getLeadService("vinyl-siding")!;

const story = serviceStory("vinyl-siding")!;

export const metadata = pageMetadata({
  title: story.title,
  description: story.description,
  path: service.path,
});

export default function Page() {
  return <ServiceLeadPage service={service} />;
}
