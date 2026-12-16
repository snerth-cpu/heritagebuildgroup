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
        path: "/service-areas/erie-county-pa",
        intro: "Roofing, siding, barns, garages, and commercial exteriors across Erie County.",
        planning: "Lake-effect weather is part of planning a roof in Erie County. Tell us the building type and send photos of the current roof or walls.",
      }}
    />
  );
}