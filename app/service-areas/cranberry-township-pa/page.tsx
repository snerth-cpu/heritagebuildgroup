import { LocationPage } from "@/components/location-page";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Metal Roofing & Siding Cranberry Township PA",
  description: "Residential and commercial metal roofing and siding in Cranberry Township, PA, including exposed-fastener roofs on homes.",
  path: "/service-areas/cranberry-township-pa",
});

export default function Page() {
  return (
    <LocationPage
      location={{
        name: "Cranberry Township",
        path: "/service-areas/cranberry-township-pa",
        intro: "Roofing, siding, and exterior work for homes and commercial properties in Cranberry Township.",
        planning: "Tell us whether the property is a house or a commercial building, and send photos if access or the roof shape is tight.",
      }}
    />
  );
}
