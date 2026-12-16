import { LocationPage } from "@/components/location-page";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Metal Roofing & Siding Pittsburgh PA",
  description: "Exposed-fastener and standing seam metal roofing, metal siding, and commercial exteriors throughout Pittsburgh and Greater Pittsburgh, PA.",
  path: "/service-areas/pittsburgh-pa",
});

export default function Page() {
  return (
    <LocationPage
      location={{
        name: "Greater Pittsburgh",
        path: "/service-areas/pittsburgh-pa",
        intro: "Roofing, siding, windows, doors, garages, and pole buildings for homes and commercial buildings in Greater Pittsburgh.",
        planning: "Older houses and occupied commercial buildings usually need a plan for access and for how the new work meets what is already there.",
      }}
    />
  );
}
