import { LocationPage } from "@/components/location-page";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Metal Roofing & Siding Mercer County PA",
  description: "Premium metal roofing and siding for residential, commercial, and working properties throughout Mercer County, Pennsylvania.",
  path: "/service-areas/mercer-county-pa",
});

export default function Page() {
  return (
    <LocationPage
      location={{
        name: "Mercer County",
        heading: "Roofing and siding in Mercer County, PA",
        path: "/service-areas/mercer-county-pa",
        intro:
          "We replace roofing and siding on homes, barns, and businesses in Mercer County. If your barn is already standing and needs new siding, we do that work too.",
        services: ["metal-roofing", "barn-siding", "pole-buildings"],
      }}
    />
  );
}
