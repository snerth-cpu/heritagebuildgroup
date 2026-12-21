import { LocationPage } from "@/components/location-page";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Metal Roofing & Siding Butler County PA",
  description: "Exposed-fastener and standing seam metal roofing, metal siding, and commercial exteriors for homes and properties across Butler County, Pennsylvania.",
  path: "/service-areas/butler-county-pa",
});

export default function Page() {
  return (
    <LocationPage
      location={{
        name: "Butler County",
        heading: "Roofing and siding in Butler County, PA",
        path: "/service-areas/butler-county-pa",
        intro:
          "We replace roofs and siding on homes across Butler County. We also build detached garages and pole barns for parking, workshops, and equipment storage.",
        services: ["metal-roofing", "shingle-roofing", "garages", "pole-buildings"],
      }}
    />
  );
}
