import { ServiceLeadPage } from "@/components/service-lead";
import { getLeadService } from "@/lib/services";
import { serviceStory } from "@/lib/service-stories";
import { pageMetadata } from "@/lib/seo";

const service = getLeadService("fiber-cement-siding")!;

const story = serviceStory("fiber-cement-siding")!;

export const metadata = pageMetadata({
  title: story.title,
  description: story.description,
  path: service.path,
});

export default function Page() {
  return <ServiceLeadPage service={service} />;
}
