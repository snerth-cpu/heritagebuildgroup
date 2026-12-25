import { LocationPage } from "@/components/location-page";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Roofing & Siding in Erie County, PA",
  description:
    "We install metal and asphalt shingle roofs and replace siding on homes, barns, garages, and commercial buildings in Erie County.",
  path: "/service-areas/erie-county-pa",
});

export default function Page() {
  return (
    <LocationPage
      location={{
        name: "Erie County",
        heading: "Roofing and siding in Erie County, PA",
        path: "/service-areas/erie-county-pa",
        intro:
          "We install metal and shingle roofs and replace siding on homes, barns, garages, and commercial buildings in Erie County.",
        services: ["metal-roofing", "shingle-roofing", "barn-siding", "commercial"],
      }}
    />
  );
}