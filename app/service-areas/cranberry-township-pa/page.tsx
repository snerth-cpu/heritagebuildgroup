import { LocationPage } from "@/components/location-page";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Roofing & Siding in Cranberry Township, PA",
  description:
    "We replace roofs and siding on homes in and around Cranberry Township and install metal roofing and siding on local commercial buildings.",
  path: "/service-areas/cranberry-township-pa",
});

export default function Page() {
  return (
    <LocationPage
      location={{
        name: "Cranberry Township",
        heading: "Roofing and siding in Cranberry Township, PA",
        path: "/service-areas/cranberry-township-pa",
        intro:
          "We replace roofs and siding on homes in Cranberry Township and nearby communities. We also install metal roofs and siding on local commercial buildings.",
        services: ["metal-roofing", "shingle-roofing", "roof-repair", "commercial"],
      }}
    />
  );
}
