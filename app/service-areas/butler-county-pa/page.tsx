import { LocationPage } from "@/components/location-page";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Roofing & Siding in Butler County, PA",
  description:
    "We replace roofs and siding on Butler County homes and build detached garages and pole barns for parking, workshops, and equipment storage.",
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
