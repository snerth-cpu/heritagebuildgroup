import { LocationPage } from "@/components/location-page";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Metal Roofing & Siding Erie County PA",
  description:
    "Metal roofing, metal siding, and building construction for homes, barns, garages, and commercial properties across Erie County, Pennsylvania.",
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