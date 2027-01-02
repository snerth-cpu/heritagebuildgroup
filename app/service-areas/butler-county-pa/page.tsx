import { LocationPage } from "@/components/location-page";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Roofing & Siding in Butler County, PA",
  description:
    "We replace shingle roofs and siding on homes in Butler and Butler County, and build detached garages and pole barns for parking, workshops, and equipment storage.",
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
          "We replace shingle roofs and siding on homes in Butler and across Butler County, including Mars. We also install metal roofs, and we build detached garages and pole barns for parking, workshops, and equipment storage.",
        services: ["metal-roofing", "shingle-roofing", "roof-replacement", "garages", "pole-buildings"],
      }}
    />
  );
}
