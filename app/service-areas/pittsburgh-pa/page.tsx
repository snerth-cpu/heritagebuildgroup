import Link from "next/link";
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
        heading: "Roofing and siding in Greater Pittsburgh",
        path: "/service-areas/pittsburgh-pa",
        intro: (
          <>
            <Link href="/metal-roofing">Metal roofing in Greater Pittsburgh</Link> covers exposed-fastener and
            standing seam roofs. Windows, doors, garages, and pole buildings for homes and commercial buildings.
          </>
        ),
      }}
    />
  );
}
